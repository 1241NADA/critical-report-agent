const logger = require("../utils/logger")
const alertsClient = require("../service-clients/alerts-client")
const mobilityClient = require("../service-clients/mobility-client")

/**
 * Workflow: Emergency Coordination
 * 1. Get active emergency alerts
 * 2. For each alert, check traffic/mobility impact
 * 3. Identify affected zones and recommend alternative routes
 * 4. Return comprehensive emergency situation report
 */
async function emergencyCoordinationWorkflow() {
  try {
    logger.info("Starting emergency coordination workflow")

    // Step 1: Get all active alerts
    logger.debug("Step 1: Fetching active alerts")
    const alertsData = await alertsClient.getActiveAlerts(100)
    const alerts = alertsData.alerts || []
    logger.debug(`Found ${alerts.length} active alerts`)

    // Step 2: Check traffic conditions
    logger.debug("Step 2: Checking traffic conditions")
    const trafficData = await mobilityClient.getHighCongestionAreas()
    const congestionAreas = (trafficData.data && Array.isArray(trafficData.data)) ? trafficData.data : []
    logger.debug(`Found ${congestionAreas.length} high congestion areas`)

    // Step 3: Get available transport
    logger.debug("Step 3: Getting transport availability")
    const vehiclesData = await mobilityClient.getVehicles()
    const vehicles = (vehiclesData.data && Array.isArray(vehiclesData.data)) ? vehiclesData.data : []
    const activeVehicles = vehicles.filter((v) => v.status === "active")

    // Step 4: Compile emergency coordination report
    const report = {
      status: "emergency_status_report",
      timestamp: new Date().toISOString(),
      activeAlerts: {
        count: alerts.length,
        byType: alerts.reduce((acc, alert) => {
          acc[alert.alert_type] = (acc[alert.alert_type] || 0) + 1
          return acc
        }, {}),
        alerts: alerts.slice(0, 10),
      },
      trafficImpact: {
        congestionCount: congestionAreas.length,
        criticalAreas: congestionAreas.filter((a) => a.congestionLevel === "severe"),
      },
      resourceAvailability: {
        totalVehicles: vehicles.length,
        activeVehicles: activeVehicles.length,
        inMaintenanceVehicles: vehicles.filter((v) => v.status === "maintenance").length,
        delayedVehicles: vehicles.filter((v) => v.status === "delayed").length,
      },
      recommendations: [
        `Dispatch ${Math.ceil(alerts.length / 2)} emergency vehicles to affected zones`,
        `Alert ${activeVehicles.length} active transport units`,
        `Reroute traffic away from ${congestionAreas.length} critical areas`,
      ],
    }

    logger.info("Emergency coordination workflow completed successfully")
    return {
      success: true,
      data: report,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    logger.error("Emergency workflow failed", error)
    throw error
  }
}

module.exports = emergencyCoordinationWorkflow
