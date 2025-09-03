const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  patientEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  patientPhone: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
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
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for efficient querying
appointmentSchema.index({ doctor: 1, date: 1, startTime: 1 });

// Static method to check for conflicts
appointmentSchema.statics.checkConflict = async function(doctorId, date, startTime, endTime, excludeId = null) {
  const query = {
    doctor: doctorId,
    date: date,
    status: { $ne: 'cancelled' },
    $or: [
      // Check if new appointment overlaps with existing ones
      {
        startTime: { $lt: endTime },
        endTime: { $gt: startTime }
      }
    ]
  };

  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  const conflict = await this.findOne(query);
  return conflict;
};

// Pre-save middleware to validate appointment
appointmentSchema.pre('save', async function(next) {
  if (this.isNew || this.isModified('date') || this.isModified('startTime') || this.isModified('endTime')) {
    // Check if the appointment is within doctor's working hours
    const Doctor = mongoose.model('Doctor');
    const doctor = await Doctor.findById(this.doctor);
    
    if (!doctor) {
      return next(new Error('Doctor not found'));
    }

    // Check if the date is a working day
    const dayName = this.date.toLocaleDateString('en-US', { weekday: 'long' });
    if (!doctor.workingDays.includes(dayName)) {
      return next(new Error('Doctor does not work on this day'));
    }

    // Check if the appointment time is within working hours
    const appointmentStart = new Date(this.date);
    const [startHour, startMinute] = this.startTime.split(':');
    appointmentStart.setHours(parseInt(startHour), parseInt(startMinute), 0, 0);

    const appointmentEnd = new Date(this.date);
    const [endHour, endMinute] = this.endTime.split(':');
    appointmentEnd.setHours(parseInt(endHour), parseInt(endMinute), 0, 0);

    const workingStart = new Date(this.date);
    const [workStartHour, workStartMinute] = doctor.workingHours.start.split(':');
    workingStart.setHours(parseInt(workStartHour), parseInt(workStartMinute), 0, 0);

    const workingEnd = new Date(this.date);
    const [workEndHour, workEndMinute] = doctor.workingHours.end.split(':');
    workingEnd.setHours(parseInt(workEndHour), parseInt(workEndMinute), 0, 0);

    if (appointmentStart < workingStart || appointmentEnd > workingEnd) {
      return next(new Error('Appointment time is outside working hours'));
    }

    // Check if appointment conflicts with breaks
    const conflictsWithBreak = doctor.breaks.some(breakPeriod => {
      const breakStart = new Date(this.date);
      const [breakStartHour, breakStartMinute] = breakPeriod.startTime.split(':');
      breakStart.setHours(parseInt(breakStartHour), parseInt(breakStartMinute), 0, 0);

      const breakEnd = new Date(this.date);
      const [breakEndHour, breakEndMinute] = breakPeriod.endTime.split(':');
      breakEnd.setHours(parseInt(breakEndHour), parseInt(breakEndMinute), 0, 0);

      return appointmentStart < breakEnd && appointmentEnd > breakStart;
    });

    if (conflictsWithBreak) {
      return next(new Error('Appointment conflicts with doctor\'s break time'));
    }

    // Check for scheduling conflicts with other appointments
    const conflict = await this.constructor.checkConflict(
      this.doctor,
      this.date,
      this.startTime,
      this.endTime,
      this._id
    );

    if (conflict) {
      return next(new Error('Appointment time conflicts with another appointment'));
    }
  }
  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
