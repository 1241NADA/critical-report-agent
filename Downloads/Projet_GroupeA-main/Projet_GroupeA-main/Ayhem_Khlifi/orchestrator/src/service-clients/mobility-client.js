const axios = require("axios")

const mobilityClient = axios.create({
  baseURL: process.env.MOBILITY_SERVICE_URL || "http://localhost:3002",
  timeout: 5000,
})

module.exports = {
  getVehicles: async (params) => {
    return await mobilityClient.get("/api/vehicles", { params })
  },

  getTrafficInfo: async (params) => {
    return await mobilityClient.get("/api/traffic", { params })
  },

  getHighCongestionAreas: async () => {
    return await mobilityClient.get("/api/traffic/congestion/high")
  },

  getSchedules: async (params) => {
    return await mobilityClient.get("/api/schedules", { params })
  },
}
