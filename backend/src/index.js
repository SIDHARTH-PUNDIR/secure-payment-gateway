import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js'; 
import authRoutes from './routes/authRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';

// Initialize environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // Allow requests from your Vite frontend
    credentials: true,               // Allow sending cookies/authorization headers
}));
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);

app.use('/api/payments', paymentRoutes); // <-- Add this line

// Test Database Connection on Startup
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('❌ Error connecting to PostgreSQL:', err.message);
    } else {
        console.log('✅ Database connected successfully at:', res.rows[0].now);
    }
});

// Initialize Server (This is what keeps the server alive!)
app.listen(PORT, () => {
    console.log(`[SERVER] Running on http://localhost:${PORT}`);
});