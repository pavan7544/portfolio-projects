const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/yourdbname', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ====== SCHEMAS ======

const User = mongoose.model('User', new mongoose.Schema({
    name: String,
    email: String,
    password: String
}));

const Booking = mongoose.model('Booking', new mongoose.Schema({
    from: String,
    to: String,
    time: String,
    carPreference: String
}));

const Contact = mongoose.model('Contact', new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    message: String
}));

// ====== ROUTES ======

// Signup Route
app.post('/api/signup', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const user = new User({ name, email, password });
        await user.save();
        res.json({ message: 'Signup successful' });
    } catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({ message: 'Signup failed' });
    }
});

// Login Route
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email, password });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        res.json({ message: 'Login successful', name: user.name });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: 'Login failed' });
    }
});

// Ride Booking Route
app.post('/api/book', async (req, res) => {
    const { from, to, time, carPreference } = req.body;

    try {
        const newBooking = new Booking({ from, to, time, carPreference });
        await newBooking.save();
        res.json({ message: 'Ride booked successfully!' });
    } catch (error) {
        console.error("Booking error:", error);
        res.status(500).json({ message: 'Something went wrong. Please try again.' });
    }
});

// Contact Form Route
app.post('/api/contact', async (req, res) => {
    const { name, email, phone, message } = req.body;

    try {
        const contactEntry = new Contact({ name, email, phone, message });
        await contactEntry.save();
        res.json({ message: "Message received! We'll get back to you soon." });
    } catch (error) {
        console.error("Contact form error:", error);
        res.status(500).json({ message: "Failed to send message." });
    }
});

// Start Server
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});

const { spawn } = require('child_process');

app.post('/api/predict', (req, res) => {
    const { destination_code, duration, num_people, package_type } = req.body;

    const python = spawn('python3', ['predictor.py', destination_code, duration, num_people, package_type]);

    python.stdout.on('data', (data) => {
        const prediction = data.toString();
        res.json({ predicted_price: parseFloat(prediction) });
    });

    python.stderr.on('data', (data) => {
        console.error(`Prediction error: ${data}`);
        res.status(500).send("Prediction failed.");
    });
});

