const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
  // Primary fields (model standard names)
  title: { type: String, required: true },
  description: { type: String, required: true },
  state: { type: String, required: true },
  district: { type: String },
  accidentType: { type: String, default: '' }, // e.g., 'Road Accident', 'Railway Accident'
  transportType: { type: String },
  amount: { type: Number, required: true, default: 0 },
  eligibilityDescription: { type: String, default: '' },
  posterUrl: { type: String, default: '' }, // scheme image / poster URL

  // Frontend alias fields stored for convenience
  schemeName: { type: String }, // alias for title (populated on save)
  imageUrl: { type: String, default: '' }, // alias for posterUrl

  expiryDate: { type: Date },
  createdAt: { type: Date, default: Date.now }
}, {
  // Return virtuals when converting to JSON
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual: authorizedAmount → amount
SchemeSchema.virtual('authorizedAmount').get(function () {
  return this.amount;
});

// Virtual: eligibility → eligibilityDescription
SchemeSchema.virtual('eligibility').get(function () {
  return this.eligibilityDescription;
});

// Pre-save hook: keep alias fields in sync
SchemeSchema.pre('save', function () {
  if (this.schemeName && !this.title) this.title = this.schemeName;
  if (this.title && !this.schemeName) this.schemeName = this.title;
  if (this.imageUrl && !this.posterUrl) this.posterUrl = this.imageUrl;
  if (this.posterUrl && !this.imageUrl) this.imageUrl = this.posterUrl;
});

module.exports = mongoose.model('Scheme', SchemeSchema);
