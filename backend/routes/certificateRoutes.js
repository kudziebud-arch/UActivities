const express = require('express');
const { protect, authorizeRoles } = require('../middleware/auth');
const {
  generateCertificate,
  bulkGenerateCertificates,
  validateCertificate,
  getCertificateById,
} = require('../controllers/certificateController');

const router = express.Router();
router.post('/generate/:eventId/:studentId', protect, authorizeRoles('faculty', 'admin'), generateCertificate);
router.post('/bulk/:eventId', protect, authorizeRoles('faculty', 'admin'), bulkGenerateCertificates);
router.get('/verify/:qrCode', validateCertificate);
router.get('/:id', protect, getCertificateById);

module.exports = router;
