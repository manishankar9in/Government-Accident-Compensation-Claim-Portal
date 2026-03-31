const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  state: { type: String, required: true },
  district: { type: String }, // optional, for district specific schemes
  accidentType: { type: String }, // e.g., 'Road', 'Train', 'Workplace'
  transportType: { type: String }, // e.g., 'Bus', 'Bike'
  amount: { type: Number, required: true },
  eligibilityDescription: { type: String },
  posterUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scheme', SchemeSchema);
