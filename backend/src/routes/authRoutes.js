import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js'; // <-- Import the Bouncer

const router = express.Router();

// Public Routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected Route (Notice we pass the 'protect' function before the (req, res) arrow function)
router.get('/protected-data', protect, (req, res) => {
    res.status(200).json({
        success: true,
        secretMessage: 'Classified Payment Data Accessed Successfully.',
        userId: req.user.id // We know this ID because the middleware attached it!
    });
});

export default router;