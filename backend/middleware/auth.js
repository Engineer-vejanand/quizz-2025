// middleware/auth.js

import jwt from 'jsonwebtoken';

// 💥 REMOVE THIS LINE:
// const JWT_SECRET = process.env.JWT_SECRET; // This runs when module loads, which is too early

/**
 * Middleware to protect routes:
 */
const protect = (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];
            
            // 💥 FIX: Access process.env.JWT_SECRET HERE 
            const JWT_SECRET = process.env.JWT_SECRET; 
            
            // Add a temporary check to see if it's now loading correctly
            if (!JWT_SECRET) {
                console.error("CRITICAL ERROR: JWT_SECRET is still undefined when middleware runs!");
                return res.status(500).json({ message: 'Server configuration error: JWT Secret missing.' });
            }

            // Verify token
            const decoded = jwt.verify(token, JWT_SECRET);

            req.user = { id: decoded.id };
            next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

export default protect;