const express = require("express")
const soap = require("soap")
const router = express.Router()
const serviceConfig = require("../config/services")

let soapClient = null

async function getSoapClient() {
  if (!soapClient) {
    const url = `${serviceConfig.airQuality.baseURL}${serviceConfig.airQuality.wsdlUrl}`
    try {
      soapClient = await new Promise((resolve, reject) => {
        soap.createClient(url, (err, client) => {
          if (err) reject(err)
          else {
            console.log('SOAP Client created. Available services:', Object.keys(client))
            console.log('Methods:', client.describe())
            resolve(client)
          }
        })
      })
    } catch (error) {
      console.error("SOAP client creation failed:", error.message)
      throw new Error(`Unable to connect to SOAP service: ${error.message}`)
    }
  }
  return soapClient
}

router.get("/aqi/:zoneId", async (req, res, next) => {
  try {
    const client = await getSoapClient()
    const result = await new Promise((resolve, reject) => {
      client.AirQualityService.AirQualityPort.getAQI({ zoneId: req.params.zoneId }, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
    res.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
})

router.get("/pollutants/:zoneId", async (req, res, next) => {
  try {
    const client = await getSoapClient()
    const result = await new Promise((resolve, reject) => {
      client.AirQualityService.AirQualityPort.getPollutants({ zoneId: req.params.zoneId }, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
    res.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
})

router.get("/compare", async (req, res, next) => {
  try {
    const { zone1, zone2 } = req.query
    const client = await getSoapClient()
    const result = await new Promise((resolve, reject) => {
      client.AirQualityService.AirQualityPort.compareZones({ zone1Id: zone1, zone2Id: zone2 }, (err, result) => {
        if (err) reject(err)
        else resolve(result)
      })
    })
    res.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
})

router.get("/all", async (req, res, next) => {
  try {
    const client = await getSoapClient()
    const result = await new Promise((resolve, reject) => {
      client.AirQualityService.AirQualityPort.getAllZones({}, (err, result) => {
        if (err) {
          console.error('SOAP getAllZones error:', err)
          reject(err)
        } else {
          console.log('SOAP getAllZones result:', JSON.stringify(result))
          resolve(result)
        }
      })
    })
    res.json({ success: true, data: result })
  } catch (error) {
    console.error('Route error:', error.message)
    next(error)
  }
})

router.post("/update", async (req, res, next) => {
  try {
    const client = await getSoapClient()
    const payload = {
      zoneId: req.body.zoneId,
      aqiIndex: req.body.aqiIndex,
      pm25: req.body.pm25,
      pm10: req.body.pm10,
      o3: req.body.o3,
      no2: req.body.no2,
      so2: req.body.so2,
      co: req.body.co,
    }

    const result = await new Promise((resolve, reject) => {
      client.AirQualityService.AirQualityPort.updateAirQuality(payload, (err, response) => {
        if (err) reject(err)
        else resolve(response)
      })
    })

    res.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
})

module.exports = router
