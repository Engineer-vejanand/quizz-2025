import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    // Hash password
    const user = new User({ name, email, password });

    await user.save();

    res.status(201).json({ msg: "User registered successfully", user });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user, but EXCLUDE the 'password' field from the returned object
        // NOTE: We need the password hash for comparison, so we must query for it first.
        // We will then exclude it in the final response object.
        const user = await User.findOne({ email }); 

        if (!user) return res.status(400).json({ msg: "User not found" });

        // 2. Compare Password (Logic is correct)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        // 3. Generate Token (Logic is correct)
        console.log("Signing with Secret:", process.env.JWT_SECRET);
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        
        // 4. Create a Clean User Object for the Frontend
        // We clone the user object and delete the password property before sending it back.
        const userWithoutPassword = user.toObject(); // Convert Mongoose document to plain JS object
        delete userWithoutPassword.password;         // Securely remove the password hash

        // 5. Send Response
        res.json({ token, user: userWithoutPassword });
        
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ msg: "Internal server error" });
    }
};
