# Mini Appointment Scheduler

A MERN stack application that allows patients to book appointments with doctors, featuring intelligent time slot management, conflict detection, and a clean user interface.

## Features

- **Doctor Management**: Fixed working days, hours, and appointment slot lengths
- **Break Time Handling**: Automatic exclusion of break periods from available slots
- **Conflict Detection**: Prevents double-booking and scheduling outside working hours
- **Smart Slot Calculation**: Automatically generates available time slots based on doctor preferences
- **Responsive UI**: Modern, mobile-friendly interface built with React and Tailwind CSS
- **Real-time Validation**: Immediate feedback on appointment availability and conflicts

## Technology Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js, Tailwind CSS
- **Database**: MongoDB
- **Validation**: Mongoose schema validation with custom business logic

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── DoctorList.jsx
│   │   │   └── AppointmentForm.jsx
│   │   └── App.jsx        # Main application component
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── db/                # Database connection
│   ├── index.js           # Main server file
│   └── seed.js            # Database seeding script
└── README.md              # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Copy `config.env.example` to `config.env`
   - Update MongoDB connection string and other settings

4. **Start the server:**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## API Endpoints

### Doctors
- `GET /api/doctors` - Get all active doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `GET /api/doctors/:doctorId/slots/:date` - Get available slots for a doctor on a specific date
- `POST /api/doctors` - Create a new doctor

### Appointments
- `POST /api/appointments` - Create a new appointment
- `GET /api/appointments/doctor/:doctorId/date/:date` - Get appointments for a doctor on a specific date
- `GET /api/appointments/:id` - Get appointment by ID
- `PATCH /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Delete appointment

## Database Schema

### Doctor Model
- **Basic Info**: name, specialization
- **Schedule**: workingDays, workingHours (start/end)
- **Appointments**: appointmentSlotLength (in minutes)
- **Breaks**: Array of break periods with start/end times

### Appointment Model
- **Patient Info**: name, email, phone
- **Scheduling**: doctor reference, date, startTime, endTime
- **Status**: scheduled, completed, cancelled
- **Validation**: Automatic conflict detection and business rule enforcement

## Business Logic

### Time Slot Calculation
1. **Working Day Check**: Only shows slots for days the doctor works
2. **Working Hours**: Slots are generated within the doctor's working hours
3. **Break Exclusion**: Break periods are automatically excluded from available slots
4. **Slot Length**: Each slot respects the doctor's preferred appointment duration
5. **Conflict Prevention**: Existing appointments are filtered out

### Conflict Detection
- **Double Booking**: Prevents overlapping appointment times
- **Working Hours**: Blocks appointments outside scheduled hours
- **Break Times**: Excludes break periods from booking
- **Working Days**: Only allows bookings on designated work days

## Sample Data

The seed script creates three sample doctors:

1. **Dr. Sarah Johnson (Cardiology)**
   - Monday-Friday, 9:00 AM - 5:00 PM
   - 20-minute slots
   - Lunch break: 12:00-1:00 PM, Coffee break: 3:00-3:15 PM

2. **Dr. Michael Chen (Dermatology)**
   - Monday, Wednesday, Friday, 10:00 AM - 6:00 PM
   - 30-minute slots
   - Lunch break: 1:00-2:00 PM

3. **Dr. Emily Rodriguez (Pediatrics)**
   - Tuesday, Thursday, Saturday, 8:00 AM - 4:00 PM
   - 25-minute slots
   - Lunch break: 12:00-1:00 PM

## Usage

1. **View Doctors**: Browse available doctors and their specializations
2. **Select Doctor**: Click on a doctor to view their appointment form
3. **Choose Date**: Select a date (only working days are available)
4. **Pick Time Slot**: Choose from available time slots (breaks are automatically excluded)
5. **Enter Details**: Fill in patient information and any notes
6. **Book Appointment**: Submit the form to schedule the appointment

## Error Handling

The application provides comprehensive error handling:
- **Validation Errors**: Clear messages for invalid input
- **Conflict Errors**: Specific messages for scheduling conflicts
- **Network Errors**: User-friendly messages for connection issues
- **Business Rule Violations**: Clear explanations when appointments can't be scheduled

## Development

### Adding New Features
- **New Doctor Fields**: Extend the Doctor model in `server/models/Doctor.js`
- **Additional Validation**: Add custom validators to Mongoose schemas
- **New API Endpoints**: Create controllers and routes following the existing pattern
- **UI Components**: Build React components in the `client/src/components/` directory

### Testing
- Test the API endpoints using tools like Postman or curl
- Verify conflict detection by attempting to book overlapping appointments
- Test edge cases like booking on non-working days or during break times

## Deployment

### Backend
- Set `NODE_ENV=production` in environment variables
- Use a process manager like PM2 for production
- Configure MongoDB connection for production database

### Frontend
- Build the React app: `npm run build`
- Serve static files from a web server or CDN
- Update API endpoints to point to production backend

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For questions or issues, please check the code comments or create an issue in the repository.
