const path = require('path');
const fs = require('fs');
const Certificate = require('../models/Certificate');
const Participation = require('../models/Participation');
const User = require('../models/User');
const Event = require('../models/Event');
const { createCertificatePdf } = require('../utils/pdfGenerator');
const { sendEmail } = require('../utils/emailer');

const buildCertificateData = async (student, event) => {
  const certificate = await Certificate.create({
    student: student._id,
    event: event._id,
    fileUrl: '',
    qrCode: '',
    signature: 'UActivities Registrar',
  });
  const { fileName } = await createCertificatePdf({
    studentName: student.name,
    eventTitle: event.title,
    issueDate: certificate.issueDate,
    signature: certificate.signature,
    certificateId: certificate._id,
  });

  const fileUrl = `/certificates/${fileName}`;
  certificate.fileUrl = fileUrl;
  certificate.qrCode = certificate._id.toString();
  await certificate.save();

  student.certificates.push(certificate._id);
  await student.save();

  return certificate;
};

exports.generateCertificate = async (req, res, next) => {
  try {
    const { eventId, studentId } = req.params;
    const event = await Event.findById(eventId);
    const student = await User.findById(studentId);
    if (!event || !student) return res.status(404).json({ message: 'Event or student not found' });

    const participation = await Participation.findOne({ student: student._id, event: event._id, status: 'approved' });
    if (!participation) return res.status(400).json({ message: 'Certificate requires approved participation' });

    const certificate = await buildCertificateData(student, event);
    const io = req.app.get('io');
    io.emit('certificateGenerated', { studentId: student._id, eventId });
    await sendEmail({
      to: student.email,
      subject: 'Your UActivities Certificate is Ready',
      text: `Your certificate for ${event.title} is ready. Download it from ${process.env.FRONTEND_URL || 'http://localhost:5173'}`,
    });

    res.status(201).json(certificate);
  } catch (error) {
    next(error);
  }
};

exports.bulkGenerateCertificates = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const participations = await Participation.find({ event: event._id, status: 'approved' }).populate('student');
    const certificates = [];
    for (const participation of participations) {
      const existing = await Certificate.findOne({ student: participation.student._id, event: event._id });
      if (existing) continue;
      const certificate = await buildCertificateData(participation.student, event);
      certificates.push(certificate);
    }
    res.json({ message: 'Bulk certificates generated', count: certificates.length, certificates });
  } catch (error) {
    next(error);
  }
};

exports.getCertificateById = async (req, res, next) => {
  try {
    const certificate = await Certificate.findById(req.params.id).populate('student event');
    if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
    res.json(certificate);
  } catch (error) {
    next(error);
  }
};

exports.validateCertificate = async (req, res, next) => {
  try {
    const certificate = await Certificate.findOne({ qrCode: req.params.qrCode }).populate('student event');
    if (!certificate) return res.status(404).json({ message: 'Certificate validation failed' });
    res.json({ valid: true, certificate });
  } catch (error) {
    next(error);
  }
};
