const Doctor = require('../models/Doctor');

// Get all active doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isActive: true })
      .select('name specialization workingDays workingHours appointmentSlotLength');
    
    res.json({
      success: true,
      data: doctors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching doctors',
      error: error.message
    });
  }
};

// Get doctor by ID
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      data: doctor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching doctor',
      error: error.message
    });
  }
};

// Get available slots for a doctor on a specific date
exports.getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.params;
    
    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Date parameter is required'
      });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    const selectedDate = new Date(date);
    if (isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format'
      });
    }

    // Get all available slots for the date
    const availableSlots = doctor.getAvailableSlots(selectedDate);

    // Get existing appointments for the date
    const Appointment = require('../models/Appointment');
    const existingAppointments = await Appointment.find({
      doctor: doctorId,
      date: selectedDate,
      status: { $ne: 'cancelled' }
    });

    // Filter out booked slots
    const bookedSlots = existingAppointments.map(apt => apt.startTime);
    const freeSlots = availableSlots.filter(slot => 
      !bookedSlots.includes(slot.start)
    );

    res.json({
      success: true,
      data: {
        doctor: {
          name: doctor.name,
          specialization: doctor.specialization,
          workingHours: doctor.workingHours,
          appointmentSlotLength: doctor.appointmentSlotLength
        },
        date: selectedDate.toISOString().split('T')[0],
        availableSlots: freeSlots,
        totalSlots: availableSlots.length,
        bookedSlots: bookedSlots.length,
        freeSlots: freeSlots.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching available slots',
      error: error.message
    });
  }
};

// Create a new doctor
exports.createDoctor = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    
    res.status(201).json({
      success: true,
      message: 'Doctor created successfully',
      data: doctor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating doctor',
      error: error.message
    });
  }
};
