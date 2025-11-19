const mongoose = require('mongoose');

const shortUrlSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
  },
  originalUrl: {
    type: String,
    required: true,
  },
  clicks: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('ShortUrl', shortUrlSchema);
