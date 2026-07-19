const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
  action: { type: String, required: true }, // e.g. "STATUS_UPDATE", "SCHEME_CREATE", "USER_LOGIN"
  claimId: { type: mongoose.Schema.Types.ObjectId, ref: 'Claim' },
  performedBy: { type: String, default: 'System/Admin' },
  role: { type: String, default: 'admin' },
  ipAddress: { type: String },
  userAgent: { type: String },
  details: { type: String }, // e.g. "Changed status from Pending to Approved"
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AuditLog', AuditLogSchema);
