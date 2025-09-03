import React, { useState } from 'react';
import DoctorList from './components/DoctorList';
import AppointmentForm from './components/AppointmentForm';
import './App.css';

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [view, setView] = useState('doctors'); // 'doctors' or 'appointment'

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setView('appointment');
  };

  const handleBackToDoctors = () => {
    setSelectedDoctor(null);
    setView('doctors');
  };

  const handleAppointmentSuccess = () => {
    setSelectedDoctor(null);
    setView('doctors');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Mini Appointment Scheduler
            </h1>
            <div className="text-sm text-gray-500">
              {view === 'appointment' && selectedDoctor && (
                <span>Booking with {selectedDoctor.name}</span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'doctors' ? (
          <DoctorList onSelectDoctor={handleSelectDoctor} />
        ) : (
          <AppointmentForm
            doctor={selectedDoctor}
            onBack={handleBackToDoctors}
            onSuccess={handleAppointmentSuccess}
          />
        )}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Mini Appointment Scheduler - Built with MERN Stack
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
