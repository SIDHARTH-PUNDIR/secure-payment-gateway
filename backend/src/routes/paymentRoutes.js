import express from 'express';
import { processPayment, getTransactionHistory } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Both routes require the user to be logged in (protect middleware)
router.post('/charge', protect, processPayment);
router.get('/history', protect, getTransactionHistory);

export default router;