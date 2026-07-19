const mongoose = require('mongoose');

const districtAssignmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  state: {
    type: String,
    required: true
  },
  district: {
    type: String,
    required: true
  },
  assignedRole: {
    type: String, // e.g. Police Officer, Medical Officer, District Revenue Officer
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure a user has only one active assignment role per district
districtAssignmentSchema.index({ userId: 1, district: 1, assignedRole: 1 }, { unique: true });

module.exports = mongoose.model('DistrictAssignment', districtAssignmentSchema);
