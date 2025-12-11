const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const path = require("path")
const logger = require("../utils/logger")

const PROTO_PATH = path.join(__dirname, "../../proto/alerts.proto")
let alertClient = null

function getAlertClient() {
  if (!alertClient) {
    const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    })

    const alertsProto = grpc.loadPackageDefinition(packageDefinition).smartcity.alerts
    const serviceUrl = process.env.ALERTS_SERVICE_URL || "127.0.0.1:3004"
    alertClient = new alertsProto.AlertService(serviceUrl, grpc.credentials.createInsecure())
    logger.info("gRPC client connected to Alerts Service")
  }
  return alertClient
}

module.exports = {
  createAlert: async (alertData) => {
    const client = getAlertClient()
    return new Promise((resolve, reject) => {
      client.createAlert(alertData, (err, response) => {
        if (err) reject(err)
        else resolve(response)
      })
    })
  },

  getActiveAlerts: async (limit = 50) => {
    const client = getAlertClient()
    return new Promise((resolve, reject) => {
      client.getActiveAlerts({ active_only: true, limit }, (err, response) => {
        if (err) reject(err)
        else resolve(response)
      })
    })
  },

  getAlertsByType: async (alertType, status) => {
    const client = getAlertClient()
    return new Promise((resolve, reject) => {
      client.getAlertsByType({ alert_type: alertType, status }, (err, response) => {
        if (err) reject(err)
        else resolve(response)
      })
    })
  },
}
