const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bloodType: {
        type: String,
        enum: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
        required: true
    },
    unitsNeeded: { type: Number, required: true },
    city: { type: String, required: true }, // Filter by city
    hospitalName: { type: String, required: true },
    contactName: { type: String, required: true },
    contactPhone: { type: String, required: true },
    urgency: { type: String, enum: ['critical', 'high', 'moderate'], default: 'high' },
    isEmergency: { type: Boolean, default: false },
    status: { type: String, enum: ['open', 'fulfilled', 'cancelled'], default: 'open' },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);
