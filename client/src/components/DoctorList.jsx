import React, { useState, useEffect } from 'react';

const DoctorList = ({ onSelectDoctor }) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/doctors');
      const data = await response.json();
      
      if (data.success) {
        setDoctors(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to fetch doctors');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Doctors</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <div
            key={doctor._id}
            className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onSelectDoctor(doctor)}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {doctor.name}
            </h3>
            <p className="text-blue-600 font-medium mb-3">
              {doctor.specialization}
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium">Working Days:</span> {doctor.workingDays.join(', ')}
              </p>
              <p>
                <span className="font-medium">Hours:</span> {doctor.workingHours.start} - {doctor.workingHours.end}
              </p>
              <p>
                <span className="font-medium">Appointment Length:</span> {doctor.appointmentSlotLength} minutes
              </p>
            </div>
            <div className="mt-4">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorList;
