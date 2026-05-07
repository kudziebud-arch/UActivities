const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'faculty', 'student'], default: 'student' },
  avatar: { type: String, default: '' },
  bio: { type: String, default: '' },
  interests: { type: [String], default: [] },
  points: { type: Number, default: 0 },
  rank: { type: String, default: 'Learner' },
  badges: { type: [String], default: [] },
  certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Certificate' }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
