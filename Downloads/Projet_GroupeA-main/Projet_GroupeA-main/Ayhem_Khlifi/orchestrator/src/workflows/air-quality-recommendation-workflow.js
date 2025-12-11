const logger = require("../utils/logger")
const mobilityClient = require("../service-clients/mobility-client")
const airQualityClient = require("../service-clients/air-quality-client")

/**
 * Workflow: Check air quality and recommend transport alternatives
 * 1. Get current air quality of a zone
 * 2. If air quality is bad, find alternative zones with better air quality
 * 3. Get transport availability to those alternative zones
 * 4. Return consolidated recommendations
 */
async function airQualityRecommendationWorkflow(zoneId) {
  try {
    logger.info(`Starting air quality recommendation workflow for zone: ${zoneId}`)

    // Step 1: Get air quality for the requested zone
    logger.debug("Step 1: Fetching air quality data")
    const aqData = await airQualityClient.getAQI(zoneId)
    logger.debug("Air quality data received", aqData)

    // Step 2: If air quality is poor, find alternatives
    let alternativeZones = []
    if (aqData.aqiIndex > 100) {
      logger.warn(`Poor air quality detected in ${zoneId} (AQI: ${aqData.aqiIndex}), finding alternatives...`)

      // Get all zones and compare
      const allZones = await airQualityClient.getAllZones()
      alternativeZones = (allZones.zones || [])
        .filter((z) => z.aqiIndex < aqData.aqiIndex)
        .sort((a, b) => a.aqiIndex - b.aqiIndex)
        .slice(0, 3)

      logger.debug("Alternative zones found", alternativeZones)
    }

    // Step 3: Get transport availability
    logger.debug("Step 2: Fetching transport availability")
    const transportData = await mobilityClient.getVehicles()
    logger.debug("Transport data received", transportData)

    // Step 4: Compile recommendations
    const recommendations = {
      requestedZone: {
        zoneId: aqData.zoneId,
        zoneName: aqData.zoneName,
        aqiIndex: aqData.aqiIndex,
        status: aqData.status,
      },
      currentAirQuality: aqData.status,
      alternativeZones,
      availableTransport: {
        totalVehicles: transportData.data?.length || 0,
        activeVehicles: transportData.data?.filter((v) => v.status === "active")?.length || 0,
      },
      recommendation:
        aqData.aqiIndex > 150
          ? `Air quality is hazardous. Consider moving to ${alternativeZones[0]?.zoneName || "a cleaner zone"}`
          : aqData.aqiIndex > 100
            ? `Air quality is unhealthy. Consider alternative zones: ${alternativeZones.map((z) => z.zoneName).join(", ")}`
            : `Air quality is acceptable in ${aqData.zoneName}`,
    }

    logger.info("Air quality recommendation workflow completed successfully")
    return {
      success: true,
      data: recommendations,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    logger.error("Air quality workflow failed", error)
    throw error
  }
}

module.exports = airQualityRecommendationWorkflow
