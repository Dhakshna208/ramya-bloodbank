const express = require('express');
const router = express.Router();
const Camp = require('../models/Camp');
const { protect } = require('../middleware/auth');

// @route   GET /api/camps
// @desc    Get all upcoming blood camps
router.get('/', async (req, res) => {
    const { city } = req.query;
    let query = { date: { $gte: new Date() } }; // Only future camps
    if (city) query.city = new RegExp(city, 'i');

    try {
        const camps = await Camp.find(query).sort({ date: 1 });
        res.json(camps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/camps
// @desc    Create a blood camp (Admin or Organization)
router.post('/', protect, async (req, res) => {
    try {
        const camp = await Camp.create(req.body);
        res.status(201).json(camp);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
