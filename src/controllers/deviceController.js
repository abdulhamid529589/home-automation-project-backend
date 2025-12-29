import Device from '../models/Device.js'

// @desc    Get all devices for logged-in user
// @route   GET /api/devices
// @access  Private
export const getDevices = async (req, res, next) => {
  try {
    const devices = await Device.find({ userId: req.user.id }).sort('-createdAt')

    res.status(200).json({
      success: true,
      count: devices.length,
      data: devices,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single device
// @route   GET /api/devices/:id
// @access  Private
export const getDevice = async (req, res, next) => {
  try {
    const device = await Device.findById(req.params.id)

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      })
    }

    // Check ownership
    if (device.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    res.status(200).json({
      success: true,
      data: device,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Create new device
// @route   POST /api/devices
// @access  Private
export const createDevice = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.userId = req.user.id

    const device = await Device.create(req.body)

    // Emit socket event for real-time update
    if (req.app.get('io')) {
      req.app.get('io').emit('deviceAdded', device)
    }

    res.status(201).json({
      success: true,
      data: device,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update device (mainly state)
// @route   PUT /api/devices/:id
// @access  Private
export const updateDevice = async (req, res, next) => {
  try {
    let device = await Device.findById(req.params.id)

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      })
    }

    // Check ownership
    if (device.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    device = await Device.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    // Emit socket event for real-time update
    if (req.app.get('io')) {
      req.app.get('io').emit('deviceUpdated', device)
    }

    res.status(200).json({
      success: true,
      data: device,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete device
// @route   DELETE /api/devices/:id
// @access  Private
export const deleteDevice = async (req, res, next) => {
  try {
    const device = await Device.findById(req.params.id)

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      })
    }

    // Check ownership
    if (device.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    await device.deleteOne()

    // Emit socket event for real-time update
    if (req.app.get('io')) {
      req.app.get('io').emit('deviceDeleted', { id: req.params.id })
    }

    res.status(200).json({
      success: true,
      data: {},
    })
  } catch (error) {
    next(error)
  }
}

// @desc    ESP8266 endpoint to get device states
// @route   GET /api/devices/esp/states
// @access  ESP (API Key protected)
export const getDeviceStates = async (req, res, next) => {
  try {
    const devices = await Device.find({})

    // Format response for ESP8266
    const states = {}
    devices.forEach((device) => {
      states[device.relayPin] = device.state
    })

    res.status(200).json({
      success: true,
      states,
    })
  } catch (error) {
    next(error)
  }
}
