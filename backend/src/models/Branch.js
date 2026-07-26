const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a branch name'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'Please specify the city'],
      trim: true,
      lowercase: true, // Standardize city strings for exact query matching
    },
    address: {
      type: String,
      required: [true, 'Please add a street address'],
    },
    phone: {
      type: String,
      required: [true, 'Please add contact phone number'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Branch', branchSchema);