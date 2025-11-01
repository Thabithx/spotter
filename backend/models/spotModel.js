const mongoose = require('mongoose');

const spotSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    city: String,
    country: String,
  },
  category: String,
  description: String,
  images: [String],
  tags: [String],
  createdBy: String,
}, { timestamps: true });

module.exports = mongoose.model('Spot', spotSchema);
