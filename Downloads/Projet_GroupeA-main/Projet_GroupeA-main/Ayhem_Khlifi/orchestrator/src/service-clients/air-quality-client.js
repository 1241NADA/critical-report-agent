const soap = require("soap")
const logger = require("../utils/logger")

let soapClient = null

async function getSoapClient() {
  if (!soapClient) {
    const url = `${process.env.AIR_QUALITY_SERVICE_URL || "http://localhost:3003"}/air-quality-service?wsdl`
    try {
      soapClient = await soap.createClient(url)
      logger.info("SOAP client connected to Air Quality Service")
    } catch (error) {
      logger.error("Failed to connect to SOAP service", error)
      throw error
    }
  }
  return soapClient
}

module.exports = {
  getAQI: async (zoneId) => {
    const client = await getSoapClient()
    return new Promise((resolve, reject) => {
      client.getAQI({ zoneId }, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
  },

  getPollutants: async (zoneId) => {
    const client = await getSoapClient()
    return new Promise((resolve, reject) => {
      client.getPollutants({ zoneId }, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
  },

  compareZones: async (zone1Id, zone2Id) => {
    const client = await getSoapClient()
    return new Promise((resolve, reject) => {
      client.compareZones({ zone1Id, zone2Id }, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
  },

  getAllZones: async () => {
    const client = await getSoapClient()
    return new Promise((resolve, reject) => {
      client.getAllZones({}, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
  },
}
