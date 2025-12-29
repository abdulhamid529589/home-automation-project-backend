import mongoose from 'mongoose'

const deviceSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Please provide a device name'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['light', 'fan', 'ac', 'outlet', 'other'],
      default: 'other',
    },
    room: {
      type: String,
      required: [true, 'Please specify the room'],
      trim: true,
    },
    relayPin: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
    },
    state: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    isOnline: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

// // Update lastUpdated on state change
// deviceSchema.pre('save', function (next) {
//   if (this.isModified('state')) {
//     this.lastUpdated = Date.now()
//   }
//   return next()
// })

export default mongoose.model('Device', deviceSchema)
