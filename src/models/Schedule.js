import mongoose from 'mongoose'

const scheduleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a schedule name'],
      trim: true,
    },
    deviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Device',
      required: true,
    },
    action: {
      type: String,
      enum: ['on', 'off'],
      required: true,
    },
    time: {
      type: String,
      required: [true, 'Please provide a time'],
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Time must be in HH:MM format'],
    },
    daysOfWeek: {
      type: [Number],
      default: [0, 1, 2, 3, 4, 5, 6],
      validate: {
        validator: function (days) {
          return days.every((day) => day >= 0 && day <= 6)
        },
        message: 'Days must be between 0 (Sunday) and 6 (Saturday)',
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    lastExecuted: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
)

// Index for efficient querying
scheduleSchema.index({ userId: 1, isActive: 1 })
scheduleSchema.index({ deviceId: 1 })

export default mongoose.model('Schedule', scheduleSchema)
