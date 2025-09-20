const mongoose = require('mongoose');

const capsuleSchema = new mongoose.Schema({
  userText: {
    type: String,
    default: ''
  },
  imageUrl: {
    type: String,
    default: null
  },
  aiImageCaption: {
    type: String,
    default: ''
  },
  aiSummary: {
    type: String,
    required: true
  },
  detectedEmotion: {
    type: String,
    required: true
  },
  unlockDate: {
    type: Date,
    required: true
  },
  qrCodeData: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Capsule', capsuleSchema);