const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  firebaseUid: String,
  schemeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Scheme' },
  authorizedAmount: Number,
  email: String,
  // Claimant Details
  claimantName: String,
  phone: String,
  address: String,
  state: String,
  district: String,
  relation: String,
  // Deceased Details
  deceasedName: String,
  dateOfDeath: String,
  numberOfDeceased: Number,
  deathCertificateNumber: String,
  // Accident Details
  accidentType: String, // Bus / train / bike / car
  vehicleNumber: String,
  accidentLocation: String,
  accidentDateTime: String,
  policeFirNumber: String,
  // Payment Details
  bankName: String,
  accountNumber: String,
  ifscCode: String,
  nomineeName: String,
  // File Uploads (Encrypted local storage with secure stream endpoints)
  deathCertificateUrl: String,
  deathCertificateMimeType: String,
  firCopyUrl: String,
  firCopyMimeType: String,
  accidentImageUrl: String,
  accidentImageMimeType: String,
  vehicleImageUrl: String,
  vehicleImageMimeType: String,
  aadhaarProofUrl: String,
  aadhaarProofMimeType: String,
  
  status: {
    type: String,
    enum: [
      "Pending", 
      "Under Review", 
      "Under Verification", 
      "Approved", 
      "Approved – Our officer will contact you soon", 
      "Rejected", 
      "Rejected – Please contact support", 
      "Payment Sent",
      "Closed"
    ],
    default: "Pending"
  },
  adminRemarks: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Claim", claimSchema);
