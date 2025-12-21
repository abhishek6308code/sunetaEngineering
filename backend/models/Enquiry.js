const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    subService: { type: String, required: true },
    message: { type: String },
  },
  { timestamps: true }
);

// Prevent duplicate email OR phone
enquirySchema.index({ email: 1 }, { unique: true });
enquirySchema.index({ phone: 1 }, { unique: true });

module.exports = mongoose.model('Enquiry', enquirySchema);
