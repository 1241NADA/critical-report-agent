module.exports = {
  mobility: {
    baseURL: process.env.MOBILITY_SERVICE_URL || "http://localhost:3002",
    protocol: "rest",
    name: "Smart Mobility Service",
  },
  airQuality: {
    baseURL: process.env.AIR_QUALITY_SERVICE_URL || "http://localhost:3003",
    protocol: "soap",
    name: "Air Quality Service",
    wsdlUrl: "/air-quality-service?wsdl",
  },
  alerts: {
    baseURL: process.env.ALERTS_SERVICE_URL || "localhost:3004",
    protocol: "grpc",
    name: "Alerts Service",
    protoPath: "../proto/alerts.proto",
  },
  citizen: {
    baseURL: process.env.CITIZEN_SERVICE_URL || "http://localhost:3005",
    protocol: "graphql",
    name: "Citizen Services GraphQL",
    endpoint: "/graphql",
  },
}
