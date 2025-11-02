const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    from: { type: String, required: true },
    to: { type: String, required: true },
    time: { type: String, required: true },
    carPreference: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);
