const express = require("express")
const cors = require("cors")
const logger = require("./utils/logger")
const airQualityWorkflow = require("./workflows/air-quality-recommendation-workflow")
const emergencyWorkflow = require("./workflows/emergency-coordination-workflow")
const cityInsightsWorkflow = require("./workflows/city-insights-workflow")

const app = express()
app.use(cors())
app.use(express.json())

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "Orchestrator Engine",
    timestamp: new Date().toISOString(),
  })
})

// Workflow: Air Quality Recommendation
app.post("/workflows/air-quality-recommendation", async (req, res, next) => {
  try {
    const { zoneId } = req.body
    if (!zoneId) {
      return res.status(400).json({ error: "zoneId is required" })
    }
    const result = await airQualityWorkflow(zoneId)
    res.json(result)
  } catch (error) {
    logger.error("Air quality workflow error", error)
    res.status(500).json({ error: error.message })
  }
})

// Workflow: Emergency Coordination
app.get("/workflows/emergency-coordination", async (req, res, next) => {
  try {
    const result = await emergencyWorkflow()
    res.json(result)
  } catch (error) {
    logger.error("Emergency workflow error", error)
    res.status(500).json({ error: error.message })
  }
})

// Workflow: City Insights
app.get("/workflows/city-insights", async (req, res, next) => {
  try {
    const result = await cityInsightsWorkflow()
    res.json(result)
  } catch (error) {
    logger.error("City insights workflow error", error)
    res.status(500).json({ error: error.message })
  }
})

// Available workflows
app.get("/workflows", (req, res) => {
  res.json({
    availableWorkflows: [
      {
        name: "Air Quality Recommendation",
        endpoint: "POST /workflows/air-quality-recommendation",
        description: "Check air quality and recommend alternatives",
        body: { zoneId: "ZONE_ID" },
      },
      {
        name: "Emergency Coordination",
        endpoint: "GET /workflows/emergency-coordination",
        description: "Coordinate emergency response across services",
      },
      {
        name: "City Insights",
        endpoint: "GET /workflows/city-insights",
        description: "Get comprehensive city health report",
      },
    ],
  })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  logger.info(`Orchestrator Engine running on http://localhost:${PORT}`)
  logger.info("Available workflows at http://localhost:3001/workflows")
})
