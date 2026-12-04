const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');

// GET /api/schemes/all
router.get('/all', async (req, res) => {
  try {
    const schemes = await Scheme.find().sort({ createdAt: -1 }).lean();
    const normalized = schemes.map((scheme) => ({
      ...scheme,
      posterUrl: scheme.posterUrl || scheme.imageUrl || '',
      imageUrl: scheme.imageUrl || scheme.posterUrl || '',
      amount: scheme.amount ?? 0,
      authorizedAmount: scheme.amount ?? 0,
      eligibilityDescription: scheme.eligibilityDescription || '',
      eligibility: scheme.eligibilityDescription || ''
    }));
    res.status(200).json({ success: true, schemes: normalized });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Error fetching schemes' });
  }
});

// GET /api/schemes/filter?state=&district=&accidentType=
router.get('/filter', async (req, res) => {
  try {
    const { state, district, accidentType } = req.query;
    let query = {};
    if (state) query.state = state;
    if (district) query.district = district;
    if (accidentType) query.accidentType = accidentType;

    const schemes = await Scheme.find(query);
    res.status(200).json({ success: true, schemes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Error filtering schemes' });
  }
});

module.exports = router;
