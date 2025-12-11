const mongoose = require("mongoose")

const serviceSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
      unique: true,
    },
    name: String,
    category: String,
    description: String,
    location: {
      latitude: Number,
      longitude: Number,
      address: String,
    },
    phone: String,
    website: String,
    email: String,
    hours: {
      monday: String,
      tuesday: String,
      wednesday: String,
      thursday: String,
      friday: String,
      saturday: String,
      sunday: String,
    },
    rating: Number,
    reviews: Number,
    tags: [String],
  },
  { timestamps: true },
)

module.exports = mongoose.model("Service", serviceSchema)
