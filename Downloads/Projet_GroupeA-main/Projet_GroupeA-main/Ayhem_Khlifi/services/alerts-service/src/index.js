const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const path = require("path")
const mongoose = require("mongoose")
require("dotenv").config()

const PROTO_PATH = path.join(__dirname, "../proto/alerts.proto")

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
})

const alertsProto = grpc.loadPackageDefinition(packageDefinition).smartcity.alerts

// MongoDB Schema
const AlertSchema = new mongoose.Schema({
  alert_id: { type: String, required: true, unique: true },
  alert_type: { type: String, required: true, index: true },
  severity: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  location: String,
  latitude: Number,
  longitude: Number,
  timestamp: { type: Number, required: true, index: true },
  status: { type: String, default: 'active', index: true },
  affected_zones: [String],
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
})

const Alert = mongoose.model("Alert", AlertSchema)

// Initialize database
async function initializeDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/smart-city", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log("MongoDB connected for Alerts Service")
  } catch (error) {
    console.error("Database initialization error:", error)
  }
}

// Simulate streaming for connected clients
const subscribers = []

// Service Implementation
const alertService = {
  createAlert: async (call, callback) => {
    try {
      const alertId = `ALERT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const timestamp = Date.now()

      const alert = new Alert({
        alert_id: alertId,
        alert_type: call.request.alert_type,
        severity: call.request.severity,
        title: call.request.title,
        description: call.request.description,
        location: call.request.location,
        latitude: call.request.latitude,
        longitude: call.request.longitude,
        timestamp: timestamp,
        affected_zones: call.request.affected_zones || [],
      })

      await alert.save()

      // Broadcast to subscribers
      broadcastAlert(alert)

      callback(null, {
        success: true,
        message: "Alert created successfully",
        alert_id: alertId,
      })
    } catch (error) {
      callback(error, null)
    }
  },

  getAlert: async (call, callback) => {
    try {
      const alert = await Alert.findOne({ alert_id: call.request.alert_id })

      if (!alert) {
        callback(new Error("Alert not found"), null)
        return
      }

      callback(null, formatAlert(alert))
    } catch (error) {
      callback(error, null)
    }
  },

  getAlertsByType: async (call, callback) => {
    try {
      const query = { alert_type: call.request.alert_type }
      if (call.request.status) {
        query.status = call.request.status
      }

      const alerts = await Alert.find(query).sort({ timestamp: -1 }).limit(100)

      callback(null, {
        alerts: alerts.map(formatAlert),
        count: alerts.length,
      })
    } catch (error) {
      callback(error, null)
    }
  },

  getActiveAlerts: async (call, callback) => {
    try {
      const limit = call.request.limit || 50
      const alerts = await Alert.find({ status: "active" }).sort({ timestamp: -1 }).limit(limit)

      callback(null, {
        alerts: alerts.map(formatAlert),
        count: alerts.length,
      })
    } catch (error) {
      callback(error, null)
    }
  },

  updateAlertStatus: async (call, callback) => {
    try {
      const update = {
        status: call.request.status,
        updated_at: new Date()
      }
      if (call.request.description) {
        update.description = call.request.description
      }

      const alert = await Alert.findOneAndUpdate(
        { alert_id: call.request.alert_id },
        update,
        { new: true }
      )

      if (!alert) {
        callback(new Error("Alert not found"), null)
        return
      }

      callback(null, {
        success: true,
        message: "Alert status updated",
        alert_id: call.request.alert_id,
      })
    } catch (error) {
      callback(error, null)
    }
  },

  streamAlerts: async (call) => {
    try {
      const fromTimestamp = call.request.from_timestamp || 0
      const alerts = await Alert.find({ timestamp: { $gte: fromTimestamp } })
        .sort({ timestamp: -1 })
        .limit(100)

      for (const alert of alerts) {
        call.write(formatAlert(alert))
      }
      call.end()
    } catch (error) {
      call.destroy(error)
    }
  },

  subscribeToAlerts: async (call) => {
    const subscriber = {
      call,
      alertType: call.request.alert_type || null,
      severityFilter: call.request.severity_filter || null,
    }

    subscribers.push(subscriber)

    call.on("cancelled", () => {
      const idx = subscribers.indexOf(subscriber)
      if (idx !== -1) subscribers.splice(idx, 1)
    })
  },
}

function formatAlert(alert) {
  return {
    alert_id: alert.alert_id,
    alert_type: alert.alert_type,
    severity: alert.severity,
    title: alert.title,
    description: alert.description,
    location: alert.location,
    latitude: Number.parseFloat(alert.latitude) || 0,
    longitude: Number.parseFloat(alert.longitude) || 0,
    timestamp: alert.timestamp,
    status: alert.status,
    affected_zones: alert.affected_zones || [],
  }
}

function broadcastAlert(alert) {
  const formattedAlert = formatAlert(alert)
  subscribers.forEach((subscriber) => {
    const matchesType = !subscriber.alertType || subscriber.alertType === alert.alert_type
    const matchesSeverity = !subscriber.severityFilter || subscriber.severityFilter === alert.severity

    if (matchesType && matchesSeverity) {
      try {
        subscriber.call.write(formattedAlert)
      } catch (error) {
        console.error("Error writing to subscriber:", error)
      }
    }
  })
}

async function startServer() {
  await initializeDatabase()

  const server = new grpc.Server()
  server.addService(alertsProto.AlertService.service, alertService)

  const PORT = process.env.PORT || 3004
  server.bindAsync(`0.0.0.0:${PORT}`, grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) {
      console.error("gRPC Server error:", err)
      return
    }
    console.log(`gRPC Alert Service running on port ${port}`)
  })
}

startServer().catch((error) => {
  console.error("Failed to start server:", error)
  process.exit(1)
})
