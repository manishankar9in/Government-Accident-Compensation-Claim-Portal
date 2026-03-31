const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// POST /api/auth/google-login
router.post('/google-login', async (req, res) => {
  try {
    const { uid, name, email, photo } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        uid,
        name,
        email,
        photo,
        provider: "google",
        role: (email === "government@portalclaim.in" || email === "admin@gmail.com" || email === "admin@accidentportal.com") ? "admin" : "user"
      });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error sync user' });
  }
});

// GET /api/auth/:uid
router.get('/:uid', async (req, res) => {
  try {
    // using findOne by uid instead of firebaseUid
    const user = await User.findOne({ uid: req.params.uid });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error get user' });
  }
});

// POST /api/auth/sync (For Email/Password Registrations)
router.post('/sync', async (req, res) => {
  try {
    const { name, email, phone, state, district, firebaseUid } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        uid: firebaseUid,
        name: name || "User",
        email,
        phone,
        state,
        district,
        provider: "email",
        role: (email === "government@portalclaim.in" || email === "admin@gmail.com" || email === "admin@accidentportal.com") ? "admin" : "user"
      });
    }

    res.status(201).json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error syncing registered user' });
  }
});

// POST /api/auth/admin-login (Verify role and issue JWT)
router.post('/admin-login', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized as admin" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ success: true, token, user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error issuing admin token' });
  }
});

module.exports = router;
