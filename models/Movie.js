const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  releaseYear: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 10
  },
  category: {
    type: String,
    required: true,
    enum: ['Bollywood', 'Dual Audio', 'Hollywood', 'Telugu', 'Tamil', 'Punjabi', 'Pakistani']
  },
  posterUrl: {
    type: String
  },
  trailerUrl: {
    type: String
  },
  videoUrl: {
    type: String
  },
  duration: {
    type: String
  },
  director: {
    type: String
  },
  writers: [{
    type: String
  }],
  stars: [{
    type: String
  }],
  country: {
    type: String
  },
  language: {
    type: String
  },
  genres: [{
    type: String
  }],
  uploadDate: {
    type: Date,
    default: Date.now
  },
  views: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Movie', movieSchema);