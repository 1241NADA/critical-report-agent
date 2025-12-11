const Traffic = require("../models/Traffic")

exports.getAllTraffic = async (req, res) => {
  try {
    const { zone, congestionLevel } = req.query
    const query = {}

    if (zone) query.zone = zone
    if (congestionLevel) query.congestionLevel = congestionLevel

    const traffic = await Traffic.find(query)
    res.json({
      success: true,
      count: traffic.length,
      data: traffic,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

exports.getTrafficById = async (req, res) => {
  try {
    const traffic = await Traffic.findOne({ trafficId: req.params.trafficId })
    if (!traffic) {
      return res.status(404).json({
        success: false,
        error: "Traffic data not found",
      })
    }
    res.json({
      success: true,
      data: traffic,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

exports.createTraffic = async (req, res) => {
  try {
    const traffic = new Traffic(req.body)
    await traffic.save()

    res.status(201).json({
      success: true,
      message: "Traffic data created successfully",
      data: traffic,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    })
  }
}

exports.updateTraffic = async (req, res) => {
  try {
    const traffic = await Traffic.findOneAndUpdate(
      { trafficId: req.params.trafficId },
      {
        ...req.body,
        lastUpdated: new Date(),
      },
      { new: true },
    )

    if (!traffic) {
      return res.status(404).json({
        success: false,
        error: "Traffic data not found",
      })
    }

    res.json({
      success: true,
      message: "Traffic data updated successfully",
      data: traffic,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    })
  }
}

exports.getHighCongestionAreas = async (req, res) => {
  try {
    const traffic = await Traffic.find({
      $or: [{ congestionLevel: "high" }, { congestionLevel: "severe" }],
    }).sort({ averageSpeed: 1 })

    res.json({
      success: true,
      count: traffic.length,
      message: "High congestion areas",
      data: traffic,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

exports.deleteTraffic = async (req, res) => {
  try {
    const result = await Traffic.findOneAndDelete({ trafficId: req.params.trafficId })
    if (!result) {
      return res.status(404).json({
        success: false,
        error: "Traffic data not found",
      })
    }
    res.json({
      success: true,
      message: "Traffic data deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}
