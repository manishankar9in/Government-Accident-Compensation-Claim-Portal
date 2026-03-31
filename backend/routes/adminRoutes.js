const express = require('express');
const router = express.Router();
const Claim = require('../models/Claim');
const Scheme = require('../models/Scheme');
const User = require('../models/User');

// GET /api/admin/claims
router.get('/claims', async (req, res) => {
  try {
    const { state, district } = req.query;
    let query = {};
    if (state) query.state = state;
    if (district) query.district = district;

    const claims = await Claim.find(query).populate('userId', 'name email').sort({ createdAt: -1 });
    res.status(200).json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching all claims' });
  }
});

// PUT /api/admin/claims/:id/status
router.put('/claims/:id/status', async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status, adminRemarks, updatedAt: Date.now() },
      { new: true }
    );
    if (!claim) return res.status(404).json({ success: false, message: 'Claim not found' });
    res.status(200).json({ success: true, claim });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error updating claim status' });
  }
});

// POST /api/admin/schemes
router.post('/schemes', async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);
    res.status(201).json({ success: true, scheme });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error creating scheme' });
  }
});

// GET /api/admin/dashboard-stats
router.get('/dashboard-stats', async (req, res) => {
  try {
    const { state, district } = req.query;
    let query = {};
    if (state) query.state = state;
    if (district) query.district = district;

    const totalClaims = await Claim.countDocuments(query);
    const pendingClaims = await Claim.countDocuments({ ...query, status: 'Pending' });
    const approvedClaims = await Claim.countDocuments({ ...query, status: 'Approved' });
    const paymentSent = await Claim.countDocuments({ ...query, status: 'Payment Sent' });

    res.status(200).json({
      success: true,
      stats: { totalClaims, pendingClaims, approvedClaims, paymentSent }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching stats' });
  }
});

module.exports = router;
