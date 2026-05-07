const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  location: { type: String, default: 'Online' },
  category: { type: String, default: 'General' },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  capacity: { type: Number, default: 100 },
  tags: { type: [String], default: [] },
  points: { type: Number, default: 10 },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Participation' }],
  status: { type: String, enum: ['draft', 'published', 'completed'], default: 'published' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Event', eventSchema);
