const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  siteTitle: {
    type: String,
    default: 'CineLooms'
  },
  logoUrl: {
    type: String,
    default: '/images/logo.png'
  },
  siteDescription: {
    type: String,
    default: 'Stream your favorite movies online'
  },
  allowedFormats: {
    type: [String],
    default: ['mp4', 'mkv', 'avi']
  },
  maxFileSize: {
    type: Number,
    default: 2048 // in MB
  },
  thumbnailWidth: {
    type: Number,
    default: 300
  },
  thumbnailHeight: {
    type: Number,
    default: 450
  },
  autoGenerateThumbnails: {
    type: Boolean,
    default: true
  },
  extractMetadata: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
settingsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Settings', settingsSchema);