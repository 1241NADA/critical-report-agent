const logger = require("../utils/logger")
const airQualityClient = require("../service-clients/air-quality-client")
const mobilityClient = require("../service-clients/mobility-client")
const alertsClient = require("../service-clients/alerts-client")

/**
 * Workflow: City Insights
 * 1. Gather air quality metrics
 * 2. Analyze transport efficiency
 * 3. Check alert status
 * 4. Return comprehensive city health report
 */
async function cityInsightsWorkflow() {
  try {
    logger.info("Starting city insights workflow")

    // Step 1: Air Quality Overview
    logger.debug("Step 1: Gathering air quality metrics")
    const airQualityData = await airQualityClient.getAllZones()
    const zones = airQualityData.zones || []
    const avgAQI = zones.reduce((sum, z) => sum + z.aqiIndex, 0) / (zones.length || 1)
    const worstZone = zones.reduce((worst, z) => (z.aqiIndex > (worst.aqiIndex || 0) ? z : worst), {})

    // Step 2: Transport Efficiency
    logger.debug("Step 2: Analyzing transport efficiency")
    const vehiclesData = await mobilityClient.getVehicles()
    const vehicles = vehiclesData.data || []
    const avgOccupancy =
      vehicles.reduce((sum, v) => sum + v.capacity.occupied / v.capacity.total, 0) / (vehicles.length || 1)

    // Step 3: Alert Status
    logger.debug("Step 3: Checking alert status")
    const alertsData = await alertsClient.getActiveAlerts(100)
    const alerts = alertsData.alerts || []
    const criticalAlerts = alerts.filter((a) => a.severity === "critical" || a.severity === "high")

    // Step 4: Compile city insights
    const insights = {
      timestamp: new Date().toISOString(),
      cityHealth: {
        overallScore: Math.round((100 - avgAQI / 3) * 100) / 100,
        airQuality: {
          averageAQI: Math.round(avgAQI),
          worstZone: worstZone.zoneName,
          worstAQI: worstZone.aqiIndex,
          zonesAnalyzed: zones.length,
        },
        transportation: {
          averageOccupancy: Math.round(avgOccupancy * 100),
          activeVehicles: vehicles.filter((v) => v.status === "active").length,
          totalFleet: vehicles.length,
        },
        emergencies: {
          activeAlerts: alerts.length,
          criticalAlerts: criticalAlerts.length,
          alertTypes: [...new Set(alerts.map((a) => a.alert_type))],
        },
      },
      trends: {
        airQualityTrend: avgAQI > 100 ? "worsening" : avgAQI > 50 ? "stable" : "improving",
        trafficTrend: avgOccupancy > 0.8 ? "congested" : avgOccupancy > 0.5 ? "moderate" : "light",
      },
    }

    logger.info("City insights workflow completed successfully")
    return {
      success: true,
      data: insights,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    logger.error("City insights workflow failed", error)
    throw error
  }
}

module.exports = cityInsightsWorkflow
