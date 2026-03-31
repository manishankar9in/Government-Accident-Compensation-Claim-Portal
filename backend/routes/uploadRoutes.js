const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure multer storage (temporary local storage before upload)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (!fs.existsSync('/tmp/uploads')) {
      fs.mkdirSync('/tmp/uploads', { recursive: true });
    }
    cb(null, '/tmp/uploads');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// Accept images and pdfs
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf' || file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type! Only PDFs and Images are allowed.'), false);
  }
};

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: fileFilter
});

// POST /api/upload
router.post('/', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file explicitly uploaded' });
    
    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'accident-claims'
    });
    
    // Cleanup temp file
    fs.unlinkSync(req.file.path);
    
    res.status(200).json({ success: true, url: result.secure_url });
  } catch (err) {
    console.error('Cloudinary upload error', err);
    res.status(500).json({ success: false, message: 'File upload failed' });
  }
});

module.exports = router;
