const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema({
  userId: String,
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
  // File Uploads (URLs from Cloudinary)
  deathCertificateUrl: String,
  firCopyUrl: String,
  accidentImageUrl: String,
  vehicleImageUrl: String,
  aadhaarProofUrl: String,
  
  status: {
    type: String,
    enum: ["Pending", "Under Review", "Approved", "Rejected", "Payment Sent"],
    default: "Pending"
  },
  adminRemarks: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Claim", claimSchema);
