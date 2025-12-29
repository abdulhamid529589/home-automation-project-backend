import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import http from 'http'
import { Server } from 'socket.io'
import connectDB from './config/database.js'
import errorHandler from './middleware/errorHandler.js'
import SchedulerService from './utils/scheduler.js'

// Import routes
import authRoutes from './routes/auth.js'
import deviceRoutes from './routes/devices.js'
import sensorRoutes from './routes/sensors.js'
import scheduleRoutes from './routes/schedules.js'

// Connect to database
connectDB()

// Initialize Express
const app = express()

// Create HTTP server
const server = http.createServer(app)

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
})

// Make io accessible to routes
app.set('io', io)

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id)

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/devices', deviceRoutes)
app.use('/api/sensors', sensorRoutes)
app.use('/api/schedules', scheduleRoutes)

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  })
})

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Home Automation API',
    version: '1.0.0',
  })
})

// Error handler middleware (should be last)
app.use(errorHandler)

// Start scheduler service
const scheduler = new SchedulerService(io)
scheduler.start()

// Start server
const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
})
