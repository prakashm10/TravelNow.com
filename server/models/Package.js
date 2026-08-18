const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    originalPrice: {
      type: Number,
      required: true,
    },
    rating: {
      type: Number,
      default: 4.5,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      required: true,
    },
    highlights: [String],
    description: {
      type: String,
      required: true,
    },
    season: {
      type: String,
      enum: ['winter', 'summer', 'monsoon', 'all-year'],
      default: 'all-year',
    },
    category: {
      type: String,
      enum: ['heritage', 'nature', 'beach', 'mountain', 'adventure', 'spiritual', 'cultural', 'wildlife'],
      default: 'nature',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);
