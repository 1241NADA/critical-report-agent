const express = require("express")
const soap = require("soap")
const fs = require("fs")
const path = require("path")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 3003
const WSDL_PATH = path.join(__dirname, "../wsdl/air-quality-service.wsdl")

// MongoDB Schema
const AirQualitySchema = new mongoose.Schema({
  zone_id: { type: String, required: true, unique: true },
  zone_name: { type: String, required: true },
  latitude: Number,
  longitude: Number,
  aqi_index: Number,
  pm25: Number,
  pm10: Number,
  o3: Number,
  no2: Number,
  so2: Number,
  co: Number,
  last_updated: { type: Date, default: Date.now }
})

const AirQualityZone = mongoose.model("AirQualityZone", AirQualitySchema)

async function initializeDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/smart-city", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log("MongoDB connected for Air Quality Service")
  } catch (error) {
    console.error("Database initialization error:", error)
  }
}

// SOAP Service Implementation
const services = {
  AirQualityService: {
    AirQualityPort: {
      // Get AQI for a specific zone
      getAQI: async (args, callback) => {
        try {
          const data = await AirQualityZone.findOne({ zone_id: args.zoneId })
          
          if (!data) {
            return callback(new Error("Zone not found"), null)
          }

          callback(null, {
            zoneId: data.zone_id,
            zoneName: data.zone_name,
            aqiIndex: data.aqi_index,
            status: getAQIStatus(data.aqi_index),
            lastUpdated: data.last_updated,
          })
        } catch (error) {
          callback(error, null)
        }
      },

      // Get detailed pollutants for a zone
      getPollutants: async (args, callback) => {
        try {
          const data = await AirQualityZone.findOne({ zone_id: args.zoneId })
          
          if (!data) {
            return callback(new Error("Zone not found"), null)
          }

          callback(null, {
            zoneId: data.zone_id,
            zoneName: data.zone_name,
            pollutants: {
              pm25: data.pm25,
              pm10: data.pm10,
              o3: data.o3,
              no2: data.no2,
              so2: data.so2,
              co: data.co,
            },
            lastUpdated: data.last_updated,
          })
        } catch (error) {
          callback(error, null)
        }
      },

      // Compare air quality between zones
      compareZones: async (args, callback) => {
        try {
          const zones = await AirQualityZone.find({ 
            zone_id: { $in: [args.zone1Id, args.zone2Id] } 
          })

          if (zones.length < 2) {
            return callback(new Error("One or both zones not found"), null)
          }

          const zone1 = zones[0]
          const zone2 = zones[1]

          callback(null, {
            comparison: {
              zone1: {
                zoneId: zone1.zone_id,
                zoneName: zone1.zone_name,
                aqiIndex: zone1.aqi_index,
                status: getAQIStatus(zone1.aqi_index),
              },
              zone2: {
                zoneId: zone2.zone_id,
                zoneName: zone2.zone_name,
                aqiIndex: zone2.aqi_index,
                status: getAQIStatus(zone2.aqi_index),
              },
              betterZone: zone1.aqi_index < zone2.aqi_index ? zone1.zone_id : zone2.zone_id,
              difference: Math.abs(zone1.aqi_index - zone2.aqi_index),
            },
          })
        } catch (error) {
          callback(error, null)
        }
      },

      // Get all zones
      getAllZones: async (args, callback) => {
        try {
          const zones = await AirQualityZone.find({})

          callback(null, {
            zones: zones.map((zone) => ({
              zoneId: zone.zone_id,
              zoneName: zone.zone_name,
              aqiIndex: zone.aqi_index,
              status: getAQIStatus(zone.aqi_index),
            })),
          })
        } catch (error) {
          callback(error, null)
        }
      },

      // Update air quality data
      updateAirQuality: async (args, callback) => {
        try {
          await AirQualityZone.updateOne(
            { zone_id: args.zoneId },
            {
              aqi_index: args.aqiIndex,
              pm25: args.pm25,
              pm10: args.pm10,
              o3: args.o3,
              no2: args.no2,
              so2: args.so2,
              co: args.co,
              last_updated: new Date()
            }
          )

          callback(null, {
            message: "Air quality updated successfully",
            zoneId: args.zoneId,
          })
        } catch (error) {
          callback(error, null)
        }
      },
    },
  },
}

// Helper function to get AQI status
function getAQIStatus(aqiIndex) {
  if (aqiIndex <= 50) return "Good"
  if (aqiIndex <= 100) return "Moderate"
  if (aqiIndex <= 150) return "Unhealthy for Sensitive Groups"
  if (aqiIndex <= 200) return "Unhealthy"
  if (aqiIndex <= 300) return "Very Unhealthy"
  return "Hazardous"
}

// REST endpoints for seed data
app.post("/seed", async (req, res) => {
  try {
    const zones = [
      {
        zone_id: "ZONE_DT",
        zone_name: "Downtown",
        latitude: 40.7128,
        longitude: -74.006,
        aqi_index: 65,
        pm25: 25.5,
        pm10: 45.2,
        o3: 35.1,
        no2: 28.3,
        so2: 12.1,
        co: 0.8,
      },
      {
        zone_id: "ZONE_NORTH",
        zone_name: "North District",
        latitude: 40.758,
        longitude: -73.9855,
        aqi_index: 45,
        pm25: 18.2,
        pm10: 32.1,
        o3: 28.5,
        no2: 22.1,
        so2: 10.2,
        co: 0.6,
      },
      {
        zone_id: "ZONE_SOUTH",
        zone_name: "South District",
        latitude: 40.6892,
        longitude: -74.0445,
        aqi_index: 95,
        pm25: 38.5,
        pm10: 58.3,
        o3: 42.1,
        no2: 35.5,
        so2: 15.8,
        co: 1.2,
      },
      {
        zone_id: "ZONE_EAST",
        zone_name: "East Side",
        latitude: 40.7282,
        longitude: -73.7949,
        aqi_index: 55,
        pm25: 22.1,
        pm10: 38.9,
        o3: 32.1,
        no2: 25.3,
        so2: 11.5,
        co: 0.7,
      },
    ]

    await AirQualityZone.insertMany(zones, { ordered: false }).catch(() => {})

    res.json({ success: true, message: "Seed data inserted" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "Air Quality SOAP Service",
    timestamp: new Date().toISOString(),
  })
})

// Initialize server
async function startServer() {
  await initializeDatabase()

  // Read WSDL
  const wsdlContent = fs.readFileSync(WSDL_PATH, "utf8")

  // Start HTTP server first so SOAP can bind to it
  const server = app.listen(PORT, () => {
    console.log(`Air Quality SOAP Service running on http://localhost:${PORT}/air-quality-service`)
    console.log(`WSDL available at http://localhost:${PORT}/air-quality-service?wsdl`)
  })

  // Attach SOAP listener to the HTTP server (required by soap.listen)
  soap.listen(server, "/air-quality-service", services, wsdlContent)
}

startServer().catch((error) => {
  console.error("Failed to start server:", error)
  process.exit(1)
})
