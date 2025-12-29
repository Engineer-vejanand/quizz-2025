// models/QuizResult.js

import mongoose from 'mongoose';

const QuizResultSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    category: { 
        type: String, 
        required: true 
    },
    score: { 
        type: Number, 
        required: true 
    },
    totalQuestions: {
        type: Number,
        required: true
    },
    date: { 
        type: Date, 
        default: Date.now 
    },
});

const QuizResult = mongoose.model('QuizResult', QuizResultSchema);

export default QuizResult;
