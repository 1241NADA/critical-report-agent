const express = require("express")
const router = express.Router()
const trafficController = require("../controllers/trafficController")

router.get("/", trafficController.getAllTraffic)
router.get("/congestion/high", trafficController.getHighCongestionAreas)
router.get("/:trafficId", trafficController.getTrafficById)
router.post("/", trafficController.createTraffic)
router.put("/:trafficId", trafficController.updateTraffic)
router.delete("/:trafficId", trafficController.deleteTraffic)

module.exports = router
