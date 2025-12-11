const express = require("express")
const axios = require("axios")
const router = express.Router()
const serviceConfig = require("../config/services")

const client = axios.create({
  baseURL: serviceConfig.citizen.baseURL,
  timeout: 5000,
})

router.post("/query", async (req, res, next) => {
  try {
    const { query, variables } = req.body
    const response = await client.post(serviceConfig.citizen.endpoint, {
      query,
      variables,
    })
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

router.post("/graphql", async (req, res, next) => {
  try {
    const response = await client.post(serviceConfig.citizen.endpoint, req.body)
    res.json(response.data)
  } catch (error) {
    next(error)
  }
})

module.exports = router
