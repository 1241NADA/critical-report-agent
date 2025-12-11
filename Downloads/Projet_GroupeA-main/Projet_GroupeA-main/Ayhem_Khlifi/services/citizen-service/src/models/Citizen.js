const mongoose = require("mongoose")

const citizenSchema = new mongoose.Schema(
  {
    citizenId: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    location: {
      latitude: Number,
      longitude: Number,
      address: String,
      zone: String,
    },
    registeredServices: [String],
    preferences: {
      alertNotifications: { type: Boolean, default: true },
      newsletterSubscribed: { type: Boolean, default: false },
      language: { type: String, default: "en" },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Citizen", citizenSchema)
