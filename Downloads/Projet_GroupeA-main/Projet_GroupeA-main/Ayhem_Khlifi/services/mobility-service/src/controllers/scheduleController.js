const Schedule = require("../models/Schedule")

exports.getAllSchedules = async (req, res) => {
  try {
    const { vehicleType, line } = req.query
    const query = {}

    if (vehicleType) query.vehicleType = vehicleType
    if (line) query.line = line

    const schedules = await Schedule.find(query)
    res.json({
      success: true,
      count: schedules.length,
      data: schedules,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

exports.getScheduleById = async (req, res) => {
  try {
    const schedule = await Schedule.findOne({ scheduleId: req.params.scheduleId })
    if (!schedule) {
      return res.status(404).json({
        success: false,
        error: "Schedule not found",
      })
    }
    res.json({
      success: true,
      data: schedule,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

exports.createSchedule = async (req, res) => {
  try {
    const schedule = new Schedule(req.body)
    await schedule.save()

    res.status(201).json({
      success: true,
      message: "Schedule created successfully",
      data: schedule,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    })
  }
}

exports.updateSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findOneAndUpdate({ scheduleId: req.params.scheduleId }, req.body, { new: true })

    if (!schedule) {
      return res.status(404).json({
        success: false,
        error: "Schedule not found",
      })
    }

    res.json({
      success: true,
      message: "Schedule updated successfully",
      data: schedule,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    })
  }
}

exports.deleteSchedule = async (req, res) => {
  try {
    const result = await Schedule.findOneAndDelete({ scheduleId: req.params.scheduleId })
    if (!result) {
      return res.status(404).json({
        success: false,
        error: "Schedule not found",
      })
    }
    res.json({
      success: true,
      message: "Schedule deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}
