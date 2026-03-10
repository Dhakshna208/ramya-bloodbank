const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/requests/all
// @desc    Get all open requests (optionally filtered by city/bloodType)
router.get('/all', async (req, res) => {
    const { city, bloodType } = req.query;
    let query = { status: 'open' };

    if (city) query.city = new RegExp(city, 'i');
    if (bloodType) query.bloodType = bloodType;

    try {
        const requests = await Request.find(query)
            .populate('requesterId', 'name phone')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/requests/my
// @desc    Get requests created by the logged in user
router.get('/my', protect, async (req, res) => {
    try {
        const requests = await Request.find({ requesterId: req.user._id })
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/requests
// @desc    Create a new blood request
router.post('/', protect, async (req, res) => {
    const { bloodType, unitsNeeded, city, hospitalName, contactName, contactPhone, urgency, description } = req.body;

    try {
        const request = await Request.create({
            requesterId: req.user._id,
            bloodType,
            unitsNeeded,
            city,
            hospitalName,
            contactName,
            contactPhone,
            urgency,
            description
        });
        res.status(201).json(request);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PATCH /api/requests/:id
// @desc    Update request status (fulfilled/cancelled)
router.patch('/:id', protect, async (req, res) => {
    try {
        const request = await Request.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        if (request.requesterId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        request.status = req.body.status || request.status;
        await request.save();
        res.json(request);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/requests/donors
// @desc    Find available donors by city and blood type
router.get('/donors', async (req, res) => {
    const { city, bloodType } = req.query;
    let query = { role: 'donor', isAvailable: true };

    if (city) query.city = new RegExp(city, 'i');
    if (bloodType) query.bloodType = bloodType;

    try {
        const donors = await User.find(query).select('name bloodType city phone isAvailable');
        res.json(donors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
