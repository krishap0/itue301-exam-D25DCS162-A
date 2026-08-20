import React from 'react';

const AppointmentCard = ({ patientName, doctorName, date, timeSlot, status }) => {
  // Determine CSS class based on appointment status value (Task 1 Requirement)
  const getStatusClass = (statusVal) => {
    switch (statusVal?.toLowerCase()) {
      case 'confirmed':
        return 'status-badge status-confirmed';
      case 'pending':
        return 'status-badge status-pending';
      case 'cancelled':
        return 'status-badge status-cancelled';
      default:
        return 'status-badge status-pending';
    }
  };

  return (
    <div className="appointment-card">
      <div className="card-header">
        <div className="patient-name">👤 {patientName}</div>
        <span className={getStatusClass(status)}>
          {status || 'pending'}
        </span>
      </div>
      <div className="card-body">
        <div className="info-item">
          <span className="info-label">Doctor</span>
          <span className="info-value">👨‍⚕️ {doctorName}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Date</span>
          <span className="info-value">📅 {date}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Time Slot</span>
          <span className="info-value">⏰ {timeSlot}</span>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
