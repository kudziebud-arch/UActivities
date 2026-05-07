const express = require('express');
const { protect, authorizeRoles } = require('../middleware/auth');
const { getUsers, updateUser, deleteUser, getStatistics } = require('../controllers/userController');

const router = express.Router();
router.use(protect);
router.get('/statistics', getStatistics);
router.get('/', authorizeRoles('admin'), getUsers);
router.put('/:id', authorizeRoles('admin'), updateUser);
router.delete('/:id', authorizeRoles('admin'), deleteUser);

module.exports = router;
