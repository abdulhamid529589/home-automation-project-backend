import Schedule from '../models/Schedule.js'
import Device from '../models/Device.js'

// @desc    Get all schedules for logged-in user
// @route   GET /api/schedules
// @access  Private
export const getSchedules = async (req, res, next) => {
  try {
    const schedules = await Schedule.find({ userId: req.user.id })
      .populate('deviceId', 'name type room')
      .sort('-createdAt')

    res.status(200).json({
      success: true,
      count: schedules.length,
      data: schedules,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single schedule
// @route   GET /api/schedules/:id
// @access  Private
export const getSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id).populate('deviceId', 'name type room')

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found',
      })
    }

    // Check ownership
    if (schedule.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    res.status(200).json({
      success: true,
      data: schedule,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Create new schedule
// @route   POST /api/schedules
// @access  Private
export const createSchedule = async (req, res, next) => {
  try {
    // Verify device exists and belongs to user
    const device = await Device.findById(req.body.deviceId)

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      })
    }

    if (device.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    // Add user to req.body
    req.body.userId = req.user.id

    const schedule = await Schedule.create(req.body)

    const populatedSchedule = await Schedule.findById(schedule._id).populate(
      'deviceId',
      'name type room',
    )

    res.status(201).json({
      success: true,
      data: populatedSchedule,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update schedule
// @route   PUT /api/schedules/:id
// @access  Private
export const updateSchedule = async (req, res, next) => {
  try {
    let schedule = await Schedule.findById(req.params.id)

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found',
      })
    }

    // Check ownership
    if (schedule.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    schedule = await Schedule.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('deviceId', 'name type room')

    res.status(200).json({
      success: true,
      data: schedule,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete schedule
// @route   DELETE /api/schedules/:id
// @access  Private
export const deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id)

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found',
      })
    }

    // Check ownership
    if (schedule.userId.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized',
      })
    }

    await schedule.deleteOne()

    res.status(200).json({
      success: true,
      data: {},
    })
  } catch (error) {
    next(error)
  }
}
