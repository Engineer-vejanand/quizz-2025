import express from "express";
import { registerUser, loginUser } from "../controller/userController.js";
import protect from '../middleware/auth.js';
import User from "../models/User.js";
import QuizResult from "../models/QuizResult.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get('/dashboard', protect, async (req, res) => {
    try {
        const userId = req.user.id; // ID extracted by protect middleware

        // 1. Fetch User Data (Name, Email, Highest Score)
        // Select only the necessary fields
        const user = await User.findById(userId).select('name email highestScore');

        if (!user) {
            return res.status(404).json({ message: 'User data not found.' });
        }

        // 2. Fetch Quiz History
        // Find all quiz results belonging to this user
        const quizHistory = await QuizResult.find({ user: userId })
            .select('category score date') // Select only the fields needed by the frontend
            .sort({ date: 1 }); // 1 for ascending date (oldest first) - frontend reverses it

        // 3. Construct and Send Response
        // The structure must exactly match what Dashboard.jsx expects (data.highestScore, data.quizHistory)
        res.json({
            name: user.name,
            email: user.email,
            highestScore: user.highestScore || 0,
            quizHistory: quizHistory,
        });

    } catch (err) {
        console.error('Error fetching dashboard data:', err.message);
        // CRITICAL: Respond with a 500 status and a message
        res.status(500).json({ message: 'Internal Server Error: Failed to retrieve quiz history.' });
    }
});

export default router;
