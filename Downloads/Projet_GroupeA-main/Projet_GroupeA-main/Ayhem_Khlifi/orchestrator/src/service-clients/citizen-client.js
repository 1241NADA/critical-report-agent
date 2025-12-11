const axios = require("axios")

const citizenClient = axios.create({
  baseURL: process.env.CITIZEN_SERVICE_URL || "http://localhost:3005",
  timeout: 5000,
})

module.exports = {
  query: async (query, variables = {}) => {
    return await citizenClient.post("/graphql", {
      query,
      variables,
    })
  },

  getCitizen: async (citizenId) => {
    const query = `
      query {
        citizen(citizenId: "${citizenId}") {
          citizenId
          firstName
          lastName
          location {
            zone
            address
          }
        }
      }
    `
    return await citizenClient.post("/graphql", { query })
  },

  getEvents: async (daysAhead = 7) => {
    const query = `
      query {
        upcomingEvents(daysAhead: ${daysAhead}) {
          eventId
          title
          location {
            address
            zone
          }
          startDate
        }
      }
    `
    return await citizenClient.post("/graphql", { query })
  },
}
