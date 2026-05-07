const fs = require('fs');
const csv = require('csv-parser');
const Event = require('../models/Event');
const Participation = require('../models/Participation');
const User = require('../models/User');

exports.getEvents = async (req, res, next) => {
  try {
    const { search, category, organizer } = req.query;
    const filter = { status: 'published' };
    if (search) filter.title = { $regex: search, $options: 'i' };
    if (category) filter.category = category;
    if (organizer) filter.organizer = organizer;
    const events = await Event.find(filter).populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    next(error);
  }
};

exports.getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'name email')
      .populate({ path: 'participants', populate: { path: 'student', select: 'name email points' } });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    next(error);
  }
};

exports.createEvent = async (req, res, next) => {
  try {
    const event = await Event.create({ ...req.body, organizer: req.user._id });
    const io = req.app.get('io');
    io.emit('eventCreated', event);
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
};

exports.updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    next(error);
  }
};

exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    next(error);
  }
};

exports.uploadParticipants = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'CSV file is required' });
    }
    const rows = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => rows.push(data))
      .on('end', async () => {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        const created = [];
        for (const row of rows) {
          const email = row.email?.trim().toLowerCase();
          const student = await User.findOne({ email });
          if (!student || student.role !== 'student') continue;
          const exists = await Participation.findOne({ student: student._id, event: event._id });
          if (exists) continue;
          const participation = await Participation.create({ student: student._id, event: event._id, status: 'pending' });
          event.participants.push(participation._id);
          created.push({ student: student.name, email: student.email });
        }
        await event.save();
        res.json({ message: 'Participants uploaded successfully', created });
      });
  } catch (error) {
    next(error);
  }
};

exports.approveParticipation = async (req, res, next) => {
  try {
    const participation = await Participation.findById(req.params.participationId).populate('student event');
    if (!participation) return res.status(404).json({ message: 'Participation record not found' });
    participation.status = 'approved';
    participation.pointsEarned = participation.event.points;
    participation.attendance = true;
    await participation.save();

    const student = await User.findById(participation.student._id);
    student.points += participation.event.points;
    if (student.points >= 500) student.rank = 'Champion';
    else if (student.points >= 250) student.rank = 'Advanced';
    else if (student.points >= 100) student.rank = 'Intermediate';
    student.badges = Array.from(new Set([...student.badges, participation.event.category]));
    await student.save();

    const io = req.app.get('io');
    io.emit('participationApproved', { studentId: student._id, eventId: participation.event._id });

    res.json({ message: 'Participation approved', participation });
  } catch (error) {
    next(error);
  }
};

exports.registerParticipation = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    const already = await Participation.findOne({ student: req.user._id, event: event._id });
    if (already) return res.status(400).json({ message: 'Already registered for this event' });
    const participation = await Participation.create({ student: req.user._id, event: event._id, status: 'pending' });
    event.participants.push(participation._id);
    await event.save();
    res.status(201).json({ message: 'Registration submitted', participation });
  } catch (error) {
    next(error);
  }
};

exports.leaderboard = async (req, res, next) => {
  try {
    const leaders = await User.find({ role: 'student' }).sort({ points: -1 }).limit(10).select('name points rank badges');
    res.json(leaders);
  } catch (error) {
    next(error);
  }
};
