const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Event = require('../models/Event');

dotenv.config();
connectDB();

const seed = async () => {
  try {
    await User.deleteMany();
    await Event.deleteMany();

    const password = await bcrypt.hash('P@ssw0rd!', 12);
    const admin = await User.create({ name: 'Admin User', email: 'admin@uactivities.app', password, role: 'admin' });
    const faculty = await User.create({ name: 'Faculty Lead', email: 'faculty@uactivities.app', password, role: 'faculty', bio: 'Program coordinator', interests: ['events', 'learning'] });
    const student = await User.create({ name: 'Student One', email: 'student@uactivities.app', password, role: 'student', interests: ['science', 'coding'] });

    await Event.create([{
      title: 'STEM Learning Jam',
      description: 'A hybrid workshop for learners interested in science and technology.',
      location: 'Main Hall',
      category: 'STEM',
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
      organizer: faculty._id,
      capacity: 120,
      tags: ['STEM', 'workshop', 'hands-on'],
      points: 20,
    }, {
      title: 'Community Learning Festival',
      description: 'A student-led event celebrating peer learning and engagement.',
      location: 'Auditorium',
      category: 'Community',
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      organizer: faculty._id,
      capacity: 200,
      tags: ['community', 'leadership', 'networking'],
      points: 15,
    }]);

    console.log('Sample data seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Seeding error', error);
    process.exit(1);
  }
};

seed();
