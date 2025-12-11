const mongoose = require("mongoose")

const trafficSchema = new mongoose.Schema(
  {
    trafficId: {
      type: String,
      required: true,
      unique: true,
    },
    zone: {
      type: String,
      required: true,
    },
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      address: String,
    },
    congestionLevel: {
      type: String,
      enum: ["low", "moderate", "high", "severe"],
      default: "low",
    },
    averageSpeed: {
      type: Number,
      required: true,
    },
    maxCapacity: Number,
    currentVehicles: Number,
    incident: {
      type: String,
      description: String,
      severity: String,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Traffic", trafficSchema)
