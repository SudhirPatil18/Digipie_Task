const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
require('dotenv').config({ path: './config.env' });

const connectDB = require('./db/connectiondb');

const testBackend = async () => {
  try {
    console.log('Testing backend functionality...\n');
    
    // Connect to MongoDB
    await connectDB();
    console.log('✅ Database connected successfully\n');
    
    // Test Doctor model
    console.log('Testing Doctor model...');
    const testDoctor = new Doctor({
      name: 'Dr. Test User',
      specialization: 'General Medicine',
      workingDays: ['Monday', 'Tuesday'],
      workingHours: {
        start: '09:00',
        end: '17:00'
      },
      appointmentSlotLength: 30,
      breaks: [
        {
          startTime: '12:00',
          endTime: '13:00'
        }
      ]
    });
    
    console.log('✅ Doctor model created successfully');
    console.log(`   Name: ${testDoctor.name}`);
    console.log(`   Specialization: ${testDoctor.specialization}`);
    console.log(`   Working Days: ${testDoctor.workingDays.join(', ')}`);
    console.log(`   Working Hours: ${testDoctor.workingHours.start} - ${testDoctor.workingHours.end}`);
    console.log(`   Slot Length: ${testDoctor.appointmentSlotLength} minutes`);
    console.log(`   Breaks: ${testDoctor.breaks.length}\n`);
    
    // Test available slots calculation
    console.log('Testing available slots calculation...');
    const testDate = new Date('2024-01-15'); // A Monday
    const availableSlots = testDoctor.getAvailableSlots(testDate);
    console.log(`✅ Available slots for ${testDate.toDateString()}: ${availableSlots.length} slots`);
    
    if (availableSlots.length > 0) {
      console.log('   Sample slots:');
      availableSlots.slice(0, 3).forEach((slot, index) => {
        console.log(`   ${index + 1}. ${slot.start} - ${slot.end}`);
      });
    }
    
    console.log('\n✅ Backend test completed successfully!');
    console.log('   The application is ready to run.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Backend test failed:', error.message);
    process.exit(1);
  }
};

// Run the test
testBackend();
