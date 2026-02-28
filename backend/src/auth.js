import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import usermodel from './model/usermodel.js';
import dotenv from 'dotenv'
dotenv.config();

const authRouter = express.Router();


authRouter.post('/signup', async (req, res) => {
    try {
        const { name, email, password, pic } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please fill all the fields' });
        }
        const existingUser = await usermodel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new usermodel({
            name,
            email,
            password: hashedPassword,
            pic

        });

        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

authRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await usermodel.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token, { httpOnly: true });
        res.cookie('user', JSON.stringify({ id: user._id, name: user.name, email: user.email, pic: user.pic }), { httpOnly: false });

        res.json({ message: 'Login successful', token, userId: user._id });

    } catch (error) {

        res.status(500).json({ message: error.message });
    }
});

export default authRouter;