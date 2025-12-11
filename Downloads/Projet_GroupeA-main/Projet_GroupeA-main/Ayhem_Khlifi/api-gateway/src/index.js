const express = require("express")
const cors = require("cors")
const rateLimit = require("express-rate-limit")
require("dotenv").config()

const mobilityRoutes = require("./routes/mobility")
const airQualityRoutes = require("./routes/air-quality")
const alertsRoutes = require("./routes/alerts")
const citizenRoutes = require("./routes/citizen")
const loggingMiddleware = require("./middleware/logging")
const errorHandler = require("./middleware/error-handler")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(loggingMiddleware)

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
})
app.use(limiter)

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "API Gateway",
    timestamp: new Date().toISOString(),
    connectedServices: ["Mobility", "Air Quality", "Alerts", "Citizen Info"],
  })
})

// API Routes
app.use("/api/mobility", mobilityRoutes)
app.use("/api/air-quality", airQualityRoutes)
app.use("/api/alerts", alertsRoutes)
app.use("/api/citizen", citizenRoutes)

// Gateway info endpoint
app.get("/api/info", (req, res) => {
  res.json({
    gateway: "Smart City API Gateway",
    version: "1.0.0",
    services: {
      mobility: "/api/mobility",
      airQuality: "/api/air-quality",
      alerts: "/api/alerts",
      citizen: "/api/citizen",
    },
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
    path: req.path,
    method: req.method,
  })
})

// Error handler
app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API Gateway running on http://localhost:${PORT}`)
  console.log("Available endpoints:")
  console.log("  - http://localhost:3000/api/mobility")
  console.log("  - http://localhost:3000/api/air-quality")
  console.log("  - http://localhost:3000/api/alerts")
  console.log("  - http://localhost:3000/api/citizen")
})
