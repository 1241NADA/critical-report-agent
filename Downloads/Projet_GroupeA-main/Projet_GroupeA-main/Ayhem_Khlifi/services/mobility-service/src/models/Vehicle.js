const mongoose = require("mongoose")

const vehicleSchema = new mongoose.Schema(
  {
    vehicleId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["bus", "train", "metro"],
      required: true,
    },
    line: {
      type: String,
      required: true,
    },
    currentLocation: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      address: String,
    },
    capacity: {
      total: { type: Number, required: true },
      occupied: { type: Number, default: 0 },
    },
    status: {
      type: String,
      enum: ["active", "inactive", "maintenance", "delayed"],
      default: "active",
    },
    nextStop: {
      stopId: String,
      name: String,
      estimatedArrival: Date,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Vehicle", vehicleSchema)
