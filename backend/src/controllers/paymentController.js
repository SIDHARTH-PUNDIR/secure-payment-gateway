import pool from '../config/db.js';

// @desc    Process a simulated payment
// @route   POST /api/payments/charge
export const processPayment = async (req, res) => {
    const { amount, currency } = req.body;
    const userId = req.user.id; // We get this from the Auth Middleware!

    // Validate amount
    if (!amount || amount <= 0) {
        return res.status(400).json({ error: 'Invalid payment amount' });
    }

    try {
        // In a real app, you would call the Stripe or Razorpay API right here.
        // For this project, we are simulating a successful transaction.
        
        const newTransaction = await pool.query(
            'INSERT INTO transactions (user_id, amount, currency, status) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, amount, currency || 'USD', 'Completed']
        );

        res.status(200).json({
            success: true,
            message: 'Payment processed successfully',
            transaction: newTransaction.rows[0]
        });

    } catch (err) {
        console.error('Payment Error:', err.message);
        res.status(500).json({ error: 'Server error processing payment' });
    }
};

// @desc    Get logged-in user's transaction history
// @route   GET /api/payments/history
export const getTransactionHistory = async (req, res) => {
    const userId = req.user.id;

    try {
        const history = await pool.query(
            'SELECT * FROM transactions WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );

        res.status(200).json({
            success: true,
            transactions: history.rows
        });
    } catch (err) {
        console.error('History Fetch Error:', err.message);
        res.status(500).json({ error: 'Server error fetching history' });
    }
};