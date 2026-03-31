const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const Claim = require("../models/Claim");
const cloudinary = require("cloudinary").v2;

// Utility to upload buffer to Cloudinary using Promises
const uploadBufferToCloudinary = (buffer, folder) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: folder, resource_type: 'auto' },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

router.post(
  "/create",
  upload.fields([
    { name: "deathCertificate" },
    { name: "firCopy" },
    { name: "accidentImage" },
    { name: "vehicleImage" },
    { name: "aadhaarProof" }
  ]),
  async (req, res) => {
    try {
      let uploadUrls = {};

      const files = req.files || {};
      for (const field of Object.keys(files)) {
        const fileObj = files[field][0];
        const result = await uploadBufferToCloudinary(fileObj.buffer, 'accident-claims');
        uploadUrls[field + 'Url'] = result.secure_url;
      }

      const claim = await Claim.create({
        ...req.body,
        ...uploadUrls,
        status: "Pending"
      });

      res.status(201).json(claim);
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Error creating claim" });
    }
  }
);

// Fetch all claims for admin
router.get("/all", async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// Fetch user specific claims
router.get("/user/:userId", async (req, res) => {
  try {
    const claims = await Claim.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// Admin Review
router.put("/approve/:id", async (req, res) => {
  try {
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, adminRemarks: req.body.adminRemarks },
      { returnDocument: 'after' }
    );
    res.json(claim);
  } catch(err) {
    res.status(500).json({ success: false });
  }
});

module.exports = router;
