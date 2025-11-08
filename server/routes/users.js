const express = require('express');
const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  getUserStats,
  updateUserRole,
  deactivateUser,
  activateUser
} = require('../controllers/users');

const User = require('../models/User');
const advancedResults = require('../middleware/advancedResults');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply protect and authorize admin to all routes below
router.use(protect);
router.use(authorize('admin'));

// Routes for /api/v1/users
router
  .route('/')
  .get(advancedResults(User), getUsers)
  .post(createUser);

// Routes for /api/v1/users/:id
router
  .route('/:id')
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser);

// Route for /api/v1/users/stats
router.get('/stats', getUserStats);

// Route for /api/v1/users/:id/role
router.put('/:id/role', updateUserRole);

// Route for /api/v1/users/:id/deactivate
router.put('/:id/deactivate', deactivateUser);

// Route for /api/v1/users/:id/activate
router.put('/:id/activate', activateUser);

module.exports = router;
