import mongoose from 'mongoose'

const sensorDataSchema = new mongoose.Schema({
  sensorType: {
    type: String,
    enum: ['temperature', 'humidity', 'motion', 'gas', 'light'],
    required: true,
  },
  value: {
    type: Number,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
  room: {
    type: String,
    default: 'Living Room',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
})

// Create index for efficient querying
sensorDataSchema.index({ sensorType: 1, timestamp: -1 })
sensorDataSchema.index({ userId: 1, timestamp: -1 })

// Automatically delete old sensor data (older than 30 days)
sensorDataSchema.index({ timestamp: 1 }, { expireAfterSeconds: 2592000 })

export default mongoose.model('SensorData', sensorDataSchema)
