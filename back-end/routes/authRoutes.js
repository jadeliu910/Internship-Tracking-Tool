const express = require('express'); 
const { registerUser, loginUser, updateUserProfile, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// Register new user
router.post('/register', registerUser);

// Login existing user
router.post('/login', loginUser);

// Get logged-in user's profile
router.get('/profile', protect, getProfile);

// Update logged-in user's profile
router.put('/profile', protect, updateUserProfile);

module.exports = router;
