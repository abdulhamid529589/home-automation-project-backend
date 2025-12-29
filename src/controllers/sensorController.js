import SensorData from '../models/SensorData.js'

// @desc    Get current sensor readings
// @route   GET /api/sensors/current
// @access  Private
export const getCurrentReadings = async (req, res, next) => {
  try {
    // Get latest reading for each sensor type
    const temperature = await SensorData.findOne({
      userId: req.user.id,
      sensorType: 'temperature',
    }).sort('-timestamp')

    const humidity = await SensorData.findOne({
      userId: req.user.id,
      sensorType: 'humidity',
    }).sort('-timestamp')

    res.status(200).json({
      success: true,
      data: {
        temperature: temperature || null,
        humidity: humidity || null,
      },
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get sensor history
// @route   GET /api/sensors/history
// @access  Private
export const getSensorHistory = async (req, res, next) => {
  try {
    const { sensorType, hours = 24 } = req.query

    const startTime = new Date(Date.now() - hours * 60 * 60 * 1000)

    const query = {
      userId: req.user.id,
      timestamp: { $gte: startTime },
    }

    if (sensorType) {
      query.sensorType = sensorType
    }

    const history = await SensorData.find(query).sort('timestamp').limit(100)

    res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    })
  } catch (error) {
    next(error)
  }
}

// @desc    ESP8266 posts sensor data
// @route   POST /api/sensors/data
// @access  ESP (API Key protected)
export const postSensorData = async (req, res, next) => {
  try {
    const { temperature, humidity, userId } = req.body

    // Create sensor data entries
    const sensorData = []

    if (temperature !== undefined) {
      sensorData.push({
        sensorType: 'temperature',
        value: temperature,
        unit: '°C',
        userId: userId || '000000000000000000000000', // Default user ID for demo
        room: 'Living Room',
      })
    }

    if (humidity !== undefined) {
      sensorData.push({
        sensorType: 'humidity',
        value: humidity,
        unit: '%',
        userId: userId || '000000000000000000000000',
        room: 'Living Room',
      })
    }

    const savedData = await SensorData.insertMany(sensorData)

    // Emit socket event for real-time update
    if (req.app.get('io')) {
      req.app.get('io').emit('sensorUpdate', {
        temperature:
          temperature !== undefined ? savedData.find((d) => d.sensorType === 'temperature') : null,
        humidity:
          humidity !== undefined ? savedData.find((d) => d.sensorType === 'humidity') : null,
      })
    }

    res.status(201).json({
      success: true,
      message: 'Sensor data received',
      data: savedData,
    })
  } catch (error) {
    next(error)
  }
}
