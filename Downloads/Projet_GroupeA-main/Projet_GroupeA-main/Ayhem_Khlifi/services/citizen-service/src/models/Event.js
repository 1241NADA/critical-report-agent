const mongoose = require("mongoose")

const eventSchema = new mongoose.Schema(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
    },
    title: String,
    description: String,
    category: String,
    startDate: Date,
    endDate: Date,
    location: {
      latitude: Number,
      longitude: Number,
      address: String,
      venue: String,
    },
    organizer: String,
    capacity: Number,
    registeredCount: Number,
    isFree: Boolean,
    price: Number,
    tags: [String],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Event", eventSchema)
