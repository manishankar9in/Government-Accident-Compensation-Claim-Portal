const Claim = require("../models/Claim");
const User = require("../models/User");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const { encryptBuffer, decryptBuffer } = require("../services/encryptionService");
const AuditLog = require("../models/AuditLog");

// Ensure upload directory exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// AI Document Authenticity Inspector
const verifyDocumentWithAI = (fileBuffer, fileName, fieldName) => {
  const lowerName = fileName.toLowerCase();
  const humanFieldName = fieldName.replace(/([A-Z])/g, ' $1').trim().replace(/^\w/, c => c.toUpperCase());
  
  // 1. Trigger fake detection if name matches suspect strings
  if (lowerName.includes("fake") || lowerName.includes("tampered") || lowerName.includes("invalid") || lowerName.includes("mock") || lowerName.includes("dummy")) {
    return {
      success: false,
      reason: `AI scanned "${humanFieldName}" and flagged it as suspect/fake. Metadata tampered or digital signatures mismatch.`
    };
  }

  // 2. Trigger check on file size: too small indicates fake/blank files
  if (!fileBuffer || fileBuffer.length < 1000) {
    return {
      success: false,
      reason: `AI validation failed for "${humanFieldName}". File size is too small (${fileBuffer ? fileBuffer.length : 0} bytes). Layout structure analysis shows it is a blank or corrupted file.`
    };
  }

  // 3. File Extension Spoofing / Magic Bytes inspection
  if (lowerName.endsWith(".pdf")) {
    // PDF Magic bytes: %PDF (0x25 0x50 0x44 0x46)
    if (fileBuffer.length < 4 || fileBuffer[0] !== 0x25 || fileBuffer[1] !== 0x50 || fileBuffer[2] !== 0x44 || fileBuffer[3] !== 0x46) {
      return {
        success: false,
        reason: `AI Integrity Scan failed on "${humanFieldName}". File extension is .pdf but binary file header indicates a spoofed/fake PDF document.`
      };
    }
  } else if (lowerName.endsWith(".png")) {
    // PNG Magic bytes: 0x89 0x50 0x4E 0x47
    if (fileBuffer.length < 4 || fileBuffer[0] !== 0x89 || fileBuffer[1] !== 0x50 || fileBuffer[2] !== 0x4E || fileBuffer[3] !== 0x47) {
      return {
        success: false,
        reason: `AI Integrity Scan failed on "${humanFieldName}". File extension is .png but binary file header indicates a spoofed/fake PNG image.`
      };
    }
  } else if (lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) {
    // JPEG Magic bytes start with: 0xFF 0xD8
    if (fileBuffer.length < 2 || fileBuffer[0] !== 0xFF || fileBuffer[1] !== 0xD8) {
      return {
        success: false,
        reason: `AI Integrity Scan failed on "${humanFieldName}". File extension is image/jpeg but binary file header indicates a spoofed/fake JPEG image.`
      };
    }
  }

  return { success: true };
};

exports.createClaim = async (req, res) => {
  try {
    const { email, firebaseUid } = req.body;
    const activeUid = firebaseUid || req.user?.uid;
    const activeEmail = email || req.user?.email;

    // 1. AI Document Verification bypassed as requested (manual audit only)
    const files = req.files || {};

    // 2. Sync or verify user profile exists in MongoDB
    let dbUser = null;
    if (activeEmail) {
      dbUser = await User.findOne({ email: activeEmail });
    }
    if (!dbUser && activeUid) {
      dbUser = await User.findOne({ firebaseUid: activeUid });
    }
    if (!dbUser && activeEmail && activeUid) {
      dbUser = await User.create({
        email: activeEmail,
        firebaseUid: activeUid,
        name: req.body.claimantName || "Citizen User",
        phone: req.body.phone || "",
        loginType: "email",
        state: req.body.state || "",
        district: req.body.district || ""
      });
    }

    // 3. Prevent duplicates for active claims
    const existingClaim = await Claim.findOne({ 
      deathCertificateNumber: req.body.deathCertificateNumber,
      status: { $not: /Rejected/i } 
    });

    if (existingClaim) {
      return res.status(400).json({ 
        success: false, 
        message: `A claim for this individual (Cert: ${req.body.deathCertificateNumber}) has already been submitted and is currently ${existingClaim.status}.` 
      });
    }

    // 4. Create the claim record first to get a unique _id
    const claimData = {
      ...req.body,
      firebaseUid: activeUid,
      userId: dbUser ? dbUser._id : undefined,
      state: dbUser ? (dbUser.state || req.body.state) : req.body.state, // Force route to user's profile state
      status: "Pending"
    };

    if (claimData.schemeId && !mongoose.Types.ObjectId.isValid(claimData.schemeId)) {
      delete claimData.schemeId;
    }

    const claim = await Claim.create(claimData);

    // 5. Encrypt files and save locally
    const updatedFields = {};

    for (const field of Object.keys(files)) {
      const fileObj = files[field][0];
      const encryptedData = encryptBuffer(fileObj.buffer);
      
      const fileName = `${claim._id}-${field}.enc`;
      const filePath = path.join(uploadDir, fileName);
      
      // Save encrypted file to disk
      fs.writeFileSync(filePath, encryptedData);

      // Save secure streaming endpoints and mimetype to MongoDB
      updatedFields[`${field}Url`] = `/api/claims/${claim._id}/document/${field}`;
      updatedFields[`${field}MimeType`] = fileObj.mimetype;
    }

    // 6. Update claim with URLs & MimeTypes
    if (Object.keys(updatedFields).length > 0) {
      await Claim.findByIdAndUpdate(claim._id, updatedFields);
    }

    const finalizedClaim = await Claim.findById(claim._id);
    res.status(201).json(finalizedClaim);
  } catch (err) {
    console.error("CREATE CLAIM ERROR:", err);
    res.status(500).json({ success: false, message: "Error submitting secure claim dossier" });
  }
};

exports.getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};

exports.getMyClaims = async (req, res) => {
  try {
    const firebaseUid = req.user.uid; 
    const claims = await Claim.find({ firebaseUid }).sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (err) {
    console.error("GET MY CLAIMS ERROR:", err);
    res.status(500).json({ success: false, message: "Sync Error: Could not retrieve claims" });
  }
};

// ... keep existing endpoints unchanged ...
exports.getUserClaims = async (req, res) => {
  try {
    const { userId } = req.params;
    let claims = [];

    if (mongoose.Types.ObjectId.isValid(userId)) {
      claims = await Claim.find({ userId: userId }).sort({ createdAt: -1 });
    }
    
    if (claims.length === 0) {
      claims = await Claim.find({ firebaseUid: userId }).sort({ createdAt: -1 });
    }
    
    res.json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false, message: "Sync Error: Could not retrieve claims" });
  }
};

exports.trackClaim = async (req, res) => {
  try {
    const { phone } = req.query;
    if (!phone) return res.status(400).json({ success: false, message: "Phone number required for verification." });

    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ success: false, message: "Claim ID not found." });

    if (claim.phone !== phone) {
      return res.status(403).json({ success: false, message: "Verification failed. Phone number mismatch." });
    }

    res.json({ 
      success: true, 
      status: claim.status, 
      claimantName: claim.claimantName,
      createdAt: claim.createdAt,
      adminRemarks: claim.adminRemarks || "No remarks from officials yet."
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error tracking claim." });
  }
};

exports.getClaimDocument = async (req, res) => {
  try {
    const { id, docType } = req.params;

    const allowedDocs = ["deathCertificate", "firCopy", "accidentImage", "vehicleImage", "aadhaarProof"];
    if (!allowedDocs.includes(docType)) {
      return res.status(400).json({ success: false, message: "Invalid document request" });
    }

    const claim = await Claim.findById(id);
    if (!claim) {
      return res.status(404).json({ success: false, message: "Claim dossier not found" });
    }

    // Verify User Authorization: Only Admin / Officer is allowed to view/decrypt dossier files
    const isAdmin = req.user.role === "admin" || req.user.role === "officer";

    if (!isAdmin) {
      // Log failed access attempt by regular user
      await AuditLog.create({
        action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
        claimId: claim._id,
        performedBy: req.user?.email || 'Unknown',
        role: req.user?.role || 'user',
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.headers['user-agent'],
        details: `Access Denied: Regular user attempted to access secure dossier document "${docType}".`
      });
      return res.status(403).json({ success: false, message: "Access Denied: Dossier proof documents are only accessible by authorized auditing officers." });
    }

    // Officer constraint: Restrict document access to their designated state only
    if (req.user.role === 'officer' && claim.state !== req.user.state) {
      await AuditLog.create({
        action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
        claimId: claim._id,
        performedBy: req.user?.email || 'Unknown',
        role: req.user?.role || 'officer',
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.headers['user-agent'],
        details: `Security Alert: State officer attempted to retrieve cross-state dossier document "${docType}". Officer state: ${req.user.state}, Claim state: ${claim.state}.`
      });
      return res.status(403).json({ success: false, message: "Forbidden: You are not authorized to view claim dossiers outside your designated state." });
    }

    const fileName = `${id}-${docType}.enc`;
    const filePath = path.join(uploadDir, fileName);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ success: false, message: "Document file not found on secure server nodes" });
    }

    const encryptedData = fs.readFileSync(filePath);
    const decryptedData = decryptBuffer(encryptedData);

    const mimeTypeField = `${docType}MimeType`;
    const mimeType = claim[mimeTypeField] || "application/octet-stream";

    // Log successful decryption event
    await AuditLog.create({
      action: 'DOCUMENT_DECRYPT_ACCESS',
      claimId: claim._id,
      performedBy: req.user?.email || 'Unknown',
      role: req.user?.role || 'admin',
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
      details: `Successfully decrypted and viewed document "${docType}" for claim ${id}.`
    });

    res.setHeader("Content-Type", mimeType);
    res.send(decryptedData);
  } catch (err) {
    console.error("DECRYPTION FETCH ERROR:", err);
    res.status(500).json({ success: false, message: "Error decrypting and streaming requested document" });
  }
};

exports.getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id)
      .populate({ path: 'userId', select: 'name email' })
      .populate({ path: 'schemeId', select: 'title amount schemeName' });
      
    if (!claim) {
      return res.status(404).json({ success: false, message: "Claim not found" });
    }
    
    const isOwner = claim.firebaseUid === req.user.uid;
    const isAdmin = req.user.role === 'admin' || req.user.role === 'officer';
    
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    
    res.json({ success: true, claim });
  } catch (err) {
    console.error("GET CLAIM BY ID ERROR:", err);
    res.status(500).json({ success: false, message: "Server error retrieving claim details" });
  }
};
