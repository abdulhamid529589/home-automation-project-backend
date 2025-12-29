import express from 'express'
import {
  getDevices,
  getDevice,
  createDevice,
  updateDevice,
  deleteDevice,
  getDeviceStates,
} from '../controllers/deviceController.js'
import { protect, protectESP } from '../middleware/auth.js'

const router = express.Router()

// ESP8266 route (protected with API key)
router.get('/esp/states', protectESP, getDeviceStates)

// User routes (protected with JWT)
router.route('/').get(protect, getDevices).post(protect, createDevice)

router
  .route('/:id')
  .get(protect, getDevice)
  .put(protect, updateDevice)
  .delete(protect, deleteDevice)

export default router
