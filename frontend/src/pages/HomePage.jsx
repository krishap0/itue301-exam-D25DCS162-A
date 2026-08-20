import React, { useState, useEffect } from 'react';
import AppointmentCard from '../components/AppointmentCard';

const HomePage = () => {
  // Sample appointments state to demonstrate composition & props (Task 1 Requirement)
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: 'Alice Johnson',
      doctorName: 'Dr. Sarah Connor',
      date: '2026-08-25',
      timeSlot: '10:00 AM',
      status: 'confirmed'
    },
    {
      id: 2,
      patientName: 'Bob Williams',
      doctorName: 'Dr. John Smith',
      date: '2026-08-26',
      timeSlot: '02:30 PM',
      status: 'pending'
    },
    {
      id: 3,
      patientName: 'Carol Danvers',
      doctorName: 'Dr. Emily Watson',
      date: '2026-08-27',
      timeSlot: '11:15 AM',
      status: 'cancelled'
    }
  ]);

  // Optionally fetch live appointments from backend
  useEffect(() => {
    fetch('/api/v1/appointments')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          setAppointments(data.data);
        }
      })
      .catch(err => console.log('Using sample appointments on home page'));
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">Welcome to MedCare Plus</h1>
      <p className="page-subtitle">Hospital Appointment Management Portal</p>

      <h2 style={{ fontSize: '1.4rem', margin: '1.5rem 0 1rem 0' }}>Scheduled Appointments</h2>
      <div>
        {appointments.map((appt) => (
          <AppointmentCard
            key={appt.id || appt._id}
            patientName={appt.patientName}
            doctorName={appt.doctorName}
            date={appt.date}
            timeSlot={appt.timeSlot}
            status={appt.status}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
