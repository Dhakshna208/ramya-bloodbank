const mongoose = require('mongoose');

const campSchema = new mongoose.Schema({
    title: { type: String, required: true },
    organization: { type: String, required: true },
    date: { type: Date, required: true },
    startTime: { type: String },
    endTime: { type: String },
    location: { type: String, required: true },
    city: { type: String, required: true },
    contactPerson: { type: String },
    contactPhone: { type: String },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Camp', campSchema);
