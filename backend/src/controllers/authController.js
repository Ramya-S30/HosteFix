const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.register = async (req, res) => {
    try {
        const { name, email, password, role, roomNumber, phoneNumber } = req.body;
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Email already registered' });

        const user = await User.create({ name, email, password, role, roomNumber, phoneNumber });
        res.status(201).json({ message: 'Registered successfully', id: user._id });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.json({
            token: generateToken(user._id),
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            roomNumber: user.roomNumber
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
