const mongoose = require("mongoose")

const scheduleSchema = new mongoose.Schema(
  {
    scheduleId: {
      type: String,
      required: true,
      unique: true,
    },
    vehicleType: {
      type: String,
      enum: ["bus", "train", "metro"],
      required: true,
    },
    line: {
      type: String,
      required: true,
    },
    stops: [
      {
        stopId: String,
        name: String,
        order: Number,
        expectedTime: String,
      },
    ],
    departureTime: {
      type: Date,
      required: true,
    },
    arrivalTime: {
      type: Date,
      required: true,
    },
    frequency: {
      type: String,
      enum: ["hourly", "half-hourly", "quarter-hourly", "custom"],
      default: "hourly",
    },
    daysOfWeek: {
      type: [String],
      enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Schedule", scheduleSchema)
