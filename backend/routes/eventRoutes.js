const express = require('express');
const { protect, authorizeRoles } = require('../middleware/auth');
const { csvUpload } = require('../middleware/upload');
const {
  createEvent,
  updateEvent,
  deleteEvent,
  getEvents,
  getEventById,
  uploadParticipants,
  approveParticipation,
  registerParticipation,
  leaderboard,
} = require('../controllers/eventController');

const router = express.Router();
router.get('/', protect, getEvents);
router.get('/leaderboard', protect, leaderboard);
router.get('/:id', protect, getEventById);
router.post('/', protect, authorizeRoles('faculty', 'admin'), createEvent);
router.put('/:id', protect, authorizeRoles('faculty', 'admin'), updateEvent);
router.delete('/:id', protect, authorizeRoles('faculty', 'admin'), deleteEvent);
router.post('/:id/participants/upload', protect, authorizeRoles('faculty', 'admin'), csvUpload.single('file'), uploadParticipants);
router.post('/:id/participants/:participationId/approve', protect, authorizeRoles('faculty', 'admin'), approveParticipation);
router.post('/:id/register', protect, authorizeRoles('student'), registerParticipation);

module.exports = router;
