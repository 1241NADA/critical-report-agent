const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
require("dotenv").config()

const vehicleRoutes = require("./routes/vehicles")
const scheduleRoutes = require("./routes/schedules")
const trafficRoutes = require("./routes/traffic")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/mobility_db"
mongoose
  .connect(mongoUri)
  .then(() => console.log("MongoDB connected for Mobility Service"))
  .catch((err) => console.log("MongoDB connection error:", err))

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "Smart Mobility",
    timestamp: new Date().toISOString(),
  })
})

// API Routes
app.use("/api/vehicles", vehicleRoutes)
app.use("/api/schedules", scheduleRoutes)
app.use("/api/traffic", trafficRoutes)

// Seed endpoint
app.post("/api/seed", async (req, res) => {
  try {
    const Vehicle = require("./models/Vehicle")
    const Schedule = require("./models/Schedule")
    const Traffic = require("./models/Traffic")

    // Clear existing data
    await Vehicle.deleteMany({})
    await Schedule.deleteMany({})
    await Traffic.deleteMany({})

    // Seed vehicles
    const vehicles = await Vehicle.insertMany([
      {
        vehicleId: "BUS-001",
        type: "bus",
        line: "Route 1",
        status: "active",
        currentLocation: { 
          latitude: 40.7128, 
          longitude: -74.0060,
          address: "Downtown Terminal"
        },
        capacity: {
          total: 50,
          occupied: 32
        },
        nextStop: {
          stopId: "STOP-101",
          name: "Main Square",
          estimatedArrival: new Date(Date.now() + 5 * 60000)
        }
      },
      {
        vehicleId: "BUS-002",
        type: "bus",
        line: "Route 2",
        status: "active",
        currentLocation: { 
          latitude: 40.7589, 
          longitude: -73.9851,
          address: "City Center"
        },
        capacity: {
          total: 50,
          occupied: 45
        },
        nextStop: {
          stopId: "STOP-202",
          name: "University Campus",
          estimatedArrival: new Date(Date.now() + 8 * 60000)
        }
      },
      {
        vehicleId: "TRAIN-001",
        type: "train",
        line: "Blue Line",
        status: "active",
        currentLocation: { 
          latitude: 40.7306, 
          longitude: -73.9352,
          address: "North Station"
        },
        capacity: {
          total: 200,
          occupied: 167
        },
        nextStop: {
          stopId: "STOP-301",
          name: "Harbor Terminal",
          estimatedArrival: new Date(Date.now() + 10 * 60000)
        }
      },
    ])

    // Seed schedules
    const schedules = await Schedule.insertMany([
      {
        scheduleId: "SCH-001",
        vehicleType: "bus",
        line: "Route 1",
        departureTime: new Date("2025-11-30T08:00:00"),
        arrivalTime: new Date("2025-11-30T08:45:00"),
        stops: [
          { stopId: "STOP-101", name: "Central Station", order: 1, expectedTime: "08:00" },
          { stopId: "STOP-102", name: "Main Square", order: 2, expectedTime: "08:15" },
          { stopId: "STOP-103", name: "City Park", order: 3, expectedTime: "08:30" },
          { stopId: "STOP-104", name: "North Terminal", order: 4, expectedTime: "08:45" }
        ],
        frequency: "quarter-hourly",
        daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
      },
      {
        scheduleId: "SCH-002",
        vehicleType: "bus",
        line: "Route 2",
        departureTime: new Date("2025-11-30T07:30:00"),
        arrivalTime: new Date("2025-11-30T08:20:00"),
        stops: [
          { stopId: "STOP-201", name: "South Station", order: 1, expectedTime: "07:30" },
          { stopId: "STOP-202", name: "Market Street", order: 2, expectedTime: "07:45" },
          { stopId: "STOP-203", name: "University", order: 3, expectedTime: "08:05" },
          { stopId: "STOP-204", name: "East End", order: 4, expectedTime: "08:20" }
        ],
        frequency: "half-hourly",
        daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
      },
      {
        scheduleId: "SCH-003",
        vehicleType: "train",
        line: "Blue Line",
        departureTime: new Date("2025-11-30T06:00:00"),
        arrivalTime: new Date("2025-11-30T07:00:00"),
        stops: [
          { stopId: "STOP-301", name: "West Terminal", order: 1, expectedTime: "06:00" },
          { stopId: "STOP-302", name: "Shopping Center", order: 2, expectedTime: "06:20" },
          { stopId: "STOP-303", name: "Downtown", order: 3, expectedTime: "06:40" },
          { stopId: "STOP-304", name: "Harbor", order: 4, expectedTime: "07:00" }
        ],
        frequency: "hourly",
        daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
      },
    ])

    // Seed traffic data
    const traffic = await Traffic.insertMany([
      {
        trafficId: "TRAFFIC-001",
        zone: "Downtown",
        location: {
          latitude: 40.7128,
          longitude: -74.0060,
          address: "Downtown District"
        },
        congestionLevel: "high",
        averageSpeed: 15,
        maxCapacity: 300,
        currentVehicles: 250,
        incident: "Heavy Traffic - Rush hour congestion"
      },
      {
        trafficId: "TRAFFIC-002",
        zone: "City Center",
        location: {
          latitude: 40.7589,
          longitude: -73.9851,
          address: "City Center Area"
        },
        congestionLevel: "moderate",
        averageSpeed: 35,
        maxCapacity: 250,
        currentVehicles: 180
      },
      {
        trafficId: "TRAFFIC-003",
        zone: "Suburbs",
        location: {
          latitude: 40.7306,
          longitude: -73.9352,
          address: "Suburban Zone"
        },
        congestionLevel: "low",
        averageSpeed: 55,
        maxCapacity: 150,
        currentVehicles: 80
      },
    ])

    res.json({
      success: true,
      message: "Sample data seeded successfully",
      data: {
        vehicles: vehicles.length,
        schedules: schedules.length,
        traffic: traffic.length,
      },
    })
  } catch (error) {
    console.error("Seed error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  })
})

const PORT = process.env.PORT || 3002
app.listen(PORT, () => {
  console.log(`Mobility Service running on http://localhost:${PORT}`)
})
