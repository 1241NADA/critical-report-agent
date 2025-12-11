const express = require("express")
const router = express.Router()
const scheduleController = require("../controllers/scheduleController")

router.get("/", scheduleController.getAllSchedules)
router.get("/:scheduleId", scheduleController.getScheduleById)
router.post("/", scheduleController.createSchedule)
router.put("/:scheduleId", scheduleController.updateSchedule)
router.delete("/:scheduleId", scheduleController.deleteSchedule)

module.exports = router
