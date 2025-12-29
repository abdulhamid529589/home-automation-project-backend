import express from 'express'
import {
  getCurrentReadings,
  getSensorHistory,
  postSensorData,
} from '../controllers/sensorController.js'
import { protect, protectESP } from '../middleware/auth.js'

const router = express.Router()

// ESP8266 route (protected with API key)
router.post('/data', protectESP, postSensorData)

// User routes (protected with JWT)
router.get('/current', protect, getCurrentReadings)
router.get('/history', protect, getSensorHistory)

export default router
