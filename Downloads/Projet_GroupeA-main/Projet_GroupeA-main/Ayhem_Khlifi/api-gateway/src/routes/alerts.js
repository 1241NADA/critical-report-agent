const express = require("express")
const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const path = require("path")
const router = express.Router()
const serviceConfig = require("../config/services")

const PROTO_PATH = path.join(__dirname, "../../../proto/alerts.proto")
let alertServiceClient = null

function getAlertClient() {
  if (!alertServiceClient) {
    const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    })

    const alertsProto = grpc.loadPackageDefinition(packageDefinition).smartcity.alerts
    alertServiceClient = new alertsProto.AlertService(serviceConfig.alerts.baseURL, grpc.credentials.createInsecure())
  }
  return alertServiceClient
}

router.post("/create", (req, res, next) => {
  try {
    const client = getAlertClient()
    client.createAlert(req.body, (err, response) => {
      if (err) {
        return next(err)
      }
      res.status(201).json(response)
    })
  } catch (error) {
    next(error)
  }
})

router.get("/:alertId", (req, res, next) => {
  try {
    const client = getAlertClient()
    client.getAlert({ alert_id: req.params.alertId }, (err, response) => {
      if (err) {
        return next(err)
      }
      res.json(response)
    })
  } catch (error) {
    next(error)
  }
})

router.get("/type/:type", (req, res, next) => {
  try {
    const client = getAlertClient()
    const request = {
      alert_type: req.params.type,
      status: req.query.status || null,
    }
    client.getAlertsByType(request, (err, response) => {
      if (err) {
        return next(err)
      }
      res.json(response)
    })
  } catch (error) {
    next(error)
  }
})

router.get("/", (req, res, next) => {
  try {
    const client = getAlertClient()
    client.getActiveAlerts({ active_only: true, limit: req.query.limit || 50 }, (err, response) => {
      if (err) {
        return next(err)
      }
      res.json(response)
    })
  } catch (error) {
    next(error)
  }
})

router.put("/:alertId/status", (req, res, next) => {
  try {
    const client = getAlertClient()
    const request = {
      alert_id: req.params.alertId,
      status: req.body.status,
      description: req.body.description || null,
    }
    client.updateAlertStatus(request, (err, response) => {
      if (err) {
        return next(err)
      }
      res.json(response)
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
