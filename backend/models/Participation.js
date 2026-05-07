const mongoose = require('mongoose');

const participationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  attendance: { type: Boolean, default: false },
  pointsEarned: { type: Number, default: 0 },
  badge: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Participation', participationSchema);
