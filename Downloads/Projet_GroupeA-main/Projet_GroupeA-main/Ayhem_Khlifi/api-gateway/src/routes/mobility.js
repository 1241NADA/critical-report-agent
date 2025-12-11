const express = require("express")
const axios = require("axios")
const router = express.Router()
const serviceConfig = require("../config/services")

const client = axios.create({
  baseURL: serviceConfig.mobility.baseURL,
  timeout: 5000,
})

// Proxy REST requests
router.get("/vehicles", async (req, res, next) => {
  try {
    const response = await client.get("/api/vehicles", { params: req.query })
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.get("/vehicles/:vehicleId", async (req, res, next) => {
  try {
    const response = await client.get(`/api/vehicles/${req.params.vehicleId}`)
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.post("/vehicles", async (req, res, next) => {
  try {
    const response = await client.post("/api/vehicles", req.body)
    res.status(201).json(response.data)
  } catch (error) {
    next(error)
  }
})

router.put("/vehicles/:vehicleId", async (req, res, next) => {
  try {
    const response = await client.put(`/api/vehicles/${req.params.vehicleId}`, req.body)
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.delete("/vehicles/:vehicleId", async (req, res, next) => {
  try {
    const response = await client.delete(`/api/vehicles/${req.params.vehicleId}`)
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.get("/schedules", async (req, res, next) => {
  try {
    const response = await client.get("/api/schedules", { params: req.query })
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.get("/traffic", async (req, res, next) => {
  try {
    const response = await client.get("/api/traffic", { params: req.query })
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.get("/traffic/congestion/high", async (req, res, next) => {
  try {
    const response = await client.get("/api/traffic/congestion/high")
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.post("/seed", async (req, res, next) => {
  try {
    const response = await client.post("/api/seed")
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

module.exports = router
