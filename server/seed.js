const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
require('dotenv').config({ path: './config.env' });

const connectDB = require('./db/connectiondb');

const seedData = [
  {
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    workingHours: {
      start: '09:00',
      end: '17:00'
    },
    appointmentSlotLength: 20,
    breaks: [
      {
        startTime: '12:00',
        endTime: '13:00'
      },
      {
        startTime: '15:00',
        endTime: '15:15'
      }
    ],
    isActive: true
  },
  {
    name: 'Dr. Michael Chen',
    specialization: 'Dermatology',
    workingDays: ['Monday', 'Wednesday', 'Friday'],
    workingHours: {
      start: '10:00',
      end: '18:00'
    },
    appointmentSlotLength: 30,
    breaks: [
      {
        startTime: '13:00',
        endTime: '14:00'
      }
    ],
    isActive: true
  },
  {
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    workingDays: ['Tuesday', 'Thursday', 'Saturday'],
    workingHours: {
      start: '08:00',
      end: '16:00'
    },
    appointmentSlotLength: 25,
    breaks: [
      {
        startTime: '12:00',
        endTime: '13:00'
      }
    ],
    isActive: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Clear existing data
    await Doctor.deleteMany({});
    console.log('Cleared existing doctor data');
    
    // Insert seed data
    const doctors = await Doctor.insertMany(seedData);
    console.log(`Successfully seeded ${doctors.length} doctors`);
    
    // Display seeded data
    doctors.forEach(doctor => {
      console.log(`- ${doctor.name} (${doctor.specialization})`);
      console.log(`  Working: ${doctor.workingDays.join(', ')}`);
      console.log(`  Hours: ${doctor.workingHours.start} - ${doctor.workingHours.end}`);
      console.log(`  Slot Length: ${doctor.appointmentSlotLength} minutes`);
      console.log(`  Breaks: ${doctor.breaks.length}`);
      console.log('');
    });
    
    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
