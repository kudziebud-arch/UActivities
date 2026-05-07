const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  issueDate: { type: Date, default: Date.now },
  fileUrl: { type: String, required: true },
  qrCode: { type: String, required: true },
  signature: { type: String, default: 'UActivities Registrar' },
  template: { type: String, default: 'Standard' },
});

module.exports = mongoose.model('Certificate', certificateSchema);
