const Vehicle = require("../models/Vehicle")

// Get all vehicles
exports.getAllVehicles = async (req, res) => {
  try {
    const { type, status, line } = req.query
    const query = {}

    if (type) query.type = type
    if (status) query.status = status
    if (line) query.line = line

    const vehicles = await Vehicle.find(query).limit(100)
    res.json({
      success: true,
      count: vehicles.length,
      data: vehicles,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

// Get single vehicle by ID
exports.getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({ vehicleId: req.params.vehicleId })
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        error: "Vehicle not found",
      })
    }
    res.json({
      success: true,
      data: vehicle,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

// Create new vehicle
exports.createVehicle = async (req, res) => {
  try {
    const vehicleData = {
      vehicleId: req.body.vehicleId,
      type: req.body.type,
      line: req.body.line,
      currentLocation: req.body.currentLocation,
      capacity: req.body.capacity,
      status: req.body.status || "active",
    }

    const vehicle = new Vehicle(vehicleData)
    await vehicle.save()

    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: vehicle,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    })
  }
}

// Update vehicle location and status
exports.updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findOneAndUpdate(
      { vehicleId: req.params.vehicleId },
      {
        currentLocation: req.body.currentLocation || undefined,
        capacity: req.body.capacity || undefined,
        status: req.body.status || undefined,
        nextStop: req.body.nextStop || undefined,
        lastUpdated: new Date(),
      },
      { new: true },
    )

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        error: "Vehicle not found",
      })
    }

    res.json({
      success: true,
      message: "Vehicle updated successfully",
      data: vehicle,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    })
  }
}

// Get vehicles by proximity
exports.getVehiclesByProximity = async (req, res) => {
  try {
    const { latitude, longitude, radiusKm = 5 } = req.query

    const vehicles = await Vehicle.find({
      currentLocation: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number.parseFloat(longitude), Number.parseFloat(latitude)],
          },
          $maxDistance: radiusKm * 1000,
        },
      },
    })

    res.json({
      success: true,
      count: vehicles.length,
      data: vehicles,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}

// Delete vehicle
exports.deleteVehicle = async (req, res) => {
  try {
    const result = await Vehicle.findOneAndDelete({ vehicleId: req.params.vehicleId })

    if (!result) {
      return res.status(404).json({
        success: false,
        error: "Vehicle not found",
      })
    }

    res.json({
      success: true,
      message: "Vehicle deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    })
  }
}
