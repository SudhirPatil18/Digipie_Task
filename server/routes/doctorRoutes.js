const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');

// Get all doctors
router.get('/', doctorController.getAllDoctors);

// Get doctor by ID
router.get('/:id', doctorController.getDoctorById);

// Get available slots for a doctor on a specific date
router.get('/:doctorId/slots/:date', doctorController.getAvailableSlots);

// Create a new doctor
router.post('/', doctorController.createDoctor);

module.exports = router;
