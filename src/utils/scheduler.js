import Schedule from '../models/Schedule.js'
import Device from '../models/Device.js'

class SchedulerService {
  constructor(io) {
    this.io = io
    this.checkInterval = 60000 // Check every minute
  }

  start() {
    console.log('Scheduler service started')
    // Run immediately
    this.checkSchedules()
    // Then run every minute
    setInterval(() => this.checkSchedules(), this.checkInterval)
  }

  async checkSchedules() {
    try {
      const now = new Date()
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes(),
      ).padStart(2, '0')}`
      const currentDay = now.getDay()

      // Find active schedules that match current time and day
      const schedules = await Schedule.find({
        isActive: true,
        time: currentTime,
        daysOfWeek: currentDay,
      }).populate('deviceId')

      for (const schedule of schedules) {
        // Check if already executed in the last minute
        if (schedule.lastExecuted) {
          const timeSinceLastExec = now - new Date(schedule.lastExecuted)
          if (timeSinceLastExec < 60000) {
            continue // Skip if executed less than a minute ago
          }
        }

        // Execute the schedule
        await this.executeSchedule(schedule)
      }
    } catch (error) {
      console.error('Scheduler error:', error)
    }
  }

  async executeSchedule(schedule) {
    try {
      const device = await Device.findById(schedule.deviceId)

      if (!device) {
        console.log(`Device not found for schedule: ${schedule.name}`)
        return
      }

      // Update device state
      const newState = schedule.action === 'on'
      device.state = newState
      await device.save()

      // Update schedule last executed time
      schedule.lastExecuted = new Date()
      await schedule.save()

      // Emit socket event
      if (this.io) {
        this.io.emit('deviceUpdated', device)
        this.io.emit('scheduleExecuted', {
          scheduleId: schedule._id,
          deviceId: device._id,
          action: schedule.action,
          timestamp: new Date(),
        })
      }

      console.log(`Schedule executed: ${schedule.name} - ${device.name} turned ${schedule.action}`)
    } catch (error) {
      console.error('Error executing schedule:', error)
    }
  }
}

export default SchedulerService
