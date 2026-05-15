const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  genres: [{
    type: String,
  }],
  releaseDate: {
    type: Date,
  },
  developerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  screenshots: [{
    type: String,
  }],
  trailer: {
    type: String,
    default: '',
  },
  storeLinks: {
    steam: { type: String, default: '' },
    epic: { type: String, default: '' },
    itch: { type: String, default: '' },
  },
  steamAppId: {
    type: String,
    default: '',
  },
  currentPrice: {
    type: Number,
    default: 0,
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  downloads: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Game', gameSchema);
