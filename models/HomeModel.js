const mongoose = require('mongoose');
const homeSchema = new mongoose.Schema({
  propertyTitle: { type: String, required: true },
  propertyType: { type: String, required: true },
  country: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  fullAddress: { type: String, required: true },
  nearbyLandmark: { type: String, required: true },
  guests: { type: Number, required: true },
  bedrooms: { type: Number, required: true },
  beds: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  // json object for amenities
  amenities: { type: [String], required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
})

module.exports = mongoose.model("Home", homeSchema);