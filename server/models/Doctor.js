const mongoose = require('mongoose');

const breakSchema = new mongoose.Schema({
  startTime: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'Start time must be in HH:MM format'
    }
  },
  endTime: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'End time must be in HH:MM format'
    }
  }
});

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  specialization: {
    type: String,
    required: true,
    trim: true
  },
  workingDays: {
    type: [String],
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  },
  workingHours: {
    start: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
        },
        message: 'Start time must be in HH:MM format'
      }
    },
    end: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
        },
        message: 'End time must be in HH:MM format'
      }
    }
  },
  appointmentSlotLength: {
    type: Number,
    required: true,
    min: 15,
    max: 120,
    default: 20
  },
  breaks: [breakSchema],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Method to get available time slots for a specific date
doctorSchema.methods.getAvailableSlots = function(date) {
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  
  if (!this.workingDays.includes(dayName)) {
    return [];
  }

  const slots = [];
  const startTime = new Date(date);
  const [startHour, startMinute] = this.workingHours.start.split(':');
  startTime.setHours(parseInt(startHour), parseInt(startMinute), 0, 0);

  const endTime = new Date(date);
  const [endHour, endMinute] = this.workingHours.end.split(':');
  endTime.setHours(parseInt(endHour), parseInt(endMinute), 0, 0);

  let currentSlot = new Date(startTime);

  while (currentSlot < endTime) {
    const slotEnd = new Date(currentSlot.getTime() + this.appointmentSlotLength * 60000);
    
    if (slotEnd <= endTime) {
      // Check if slot conflicts with any break
      const isBreakTime = this.breaks.some(breakPeriod => {
        const breakStart = new Date(date);
        const [breakStartHour, breakStartMinute] = breakPeriod.startTime.split(':');
        breakStart.setHours(parseInt(breakStartHour), parseInt(breakStartMinute), 0, 0);

        const breakEnd = new Date(date);
        const [breakEndHour, breakEndMinute] = breakPeriod.endTime.split(':');
        breakEnd.setHours(parseInt(breakEndHour), parseInt(breakEndMinute), 0, 0);

        return currentSlot < breakEnd && slotEnd > breakStart;
      });

      if (!isBreakTime) {
        slots.push({
          start: currentSlot.toTimeString().slice(0, 5),
          end: slotEnd.toTimeString().slice(0, 5)
        });
      }
    }

    currentSlot = new Date(currentSlot.getTime() + this.appointmentSlotLength * 60000);
  }

  return slots;
};

module.exports = mongoose.model('Doctor', doctorSchema);
