// routes/quizRoutes.js

import express from 'express';
import QuizResult from '../models/QuizResult.js';
import User from '../models/User.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post('/submit', authMiddleware, async (req, res) => {
    try {
        const { category, score, totalQuestions } = req.body;
        const userId = req.user.id; // User ID extracted from the auth token/session

        // 1. Save the new quiz result
        const newResult = new QuizResult({
            user: userId,
            category,
            score,
            totalQuestions,
        });
        await newResult.save();

        // 2. Update the User's highest score
        const user = await User.findById(userId);
        if (user) {
            const currentHighest = user.highestScore || 0;
            if (score > currentHighest) {
                user.highestScore = score;
                await user.save();
            }
        }

        res.status(201).json({
            message: 'Quiz results saved successfully',
            result: newResult,
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

export default router;
