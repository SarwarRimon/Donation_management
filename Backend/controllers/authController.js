const User = require('../models/userModel'); // Assuming userModel handles DB operations
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Function to handle user registration (SignUp)
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body; // role added

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash the password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save user to database
    const newUser = await User.createUser(name, email.toLowerCase(), hashedPassword, role); // role passed

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Function to handle user login (LogIn)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Fetch user from DB
    const user = await User.findByEmail(email.toLowerCase());
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' }); // role added to token

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } }); // role returned
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { registerUser, loginUser };
