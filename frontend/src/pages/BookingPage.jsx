import React, { useState } from 'react';
import axios from 'axios';

const BookingPage = () => {
  // State 1: Form data object tracking user inputs (Task 2 Requirement)
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: 'Dr. Sarah Connor',
    date: '',
    timeSlot: '09:00 AM',
    reason: ''
  });

  // State 2: Meaningfully selected doctor state for live summary & preview (Task 2 Requirement)
  const [selectedDoctor, setSelectedDoctor] = useState('Dr. Sarah Connor');
  
  // Additional feedback state for submission status
  const [submitStatus, setSubmitStatus] = useState(null);

  // Handle input changes dynamically updating state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (name === 'doctorName') {
      setSelectedDoctor(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitStatus({ type: 'info', message: 'Submitting appointment...' });
      const res = await axios.post('/api/v1/appointments', formData);
      if (res.data.success) {
        setSubmitStatus({
          type: 'success',
          message: `Appointment booked successfully for ${formData.patientName} with ${formData.doctorName}!`
        });
        // Reset form
        setFormData({
          patientName: '',
          doctorName: 'Dr. Sarah Connor',
          date: '',
          timeSlot: '09:00 AM',
          reason: ''
        });
        setSelectedDoctor('Dr. Sarah Connor');
      }
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err.response?.data?.error || 'Failed to book appointment'
      });
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Book an Appointment</h1>
      <p className="page-subtitle">Schedule a consultation with our medical team</p>

      {submitStatus && (
        <div
          className={
            submitStatus.type === 'success'
              ? 'status-badge status-confirmed'
              : submitStatus.type === 'error'
              ? 'status-badge status-cancelled'
              : 'status-badge status-pending'
          }
          style={{ width: '100%', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px' }}
        >
          {submitStatus.message}
        </div>
      )}

      <div className="booking-container">
        {/* Appointment Form */}
        <div className="form-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Appointment Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="patientName">Patient Name *</label>
              <input
                type="text"
                id="patientName"
                name="patientName"
                className="form-control"
                placeholder="Enter patient full name"
                value={formData.patientName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="doctorName">Doctor Name *</label>
              <select
                id="doctorName"
                name="doctorName"
                className="form-control"
                value={formData.doctorName}
                onChange={handleChange}
                required
              >
                <option value="Dr. Sarah Connor">Dr. Sarah Connor (Cardiology)</option>
                <option value="Dr. John Smith">Dr. John Smith (Neurology)</option>
                <option value="Dr. Emily Watson">Dr. Emily Watson (Pediatrics)</option>
                <option value="Dr. Robert Bruce">Dr. Robert Bruce (Orthopedics)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Appointment Date *</label>
              <input
                type="date"
                id="date"
                name="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="timeSlot">Time Slot *</label>
              <select
                id="timeSlot"
                name="timeSlot"
                className="form-control"
                value={formData.timeSlot}
                onChange={handleChange}
                required
              >
                <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                <option value="10:30 AM">10:30 AM - 11:30 AM</option>
                <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                <option value="04:00 PM">04:00 PM - 05:00 PM</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="reason">Reason / Consultation Details</label>
              <textarea
                id="reason"
                name="reason"
                rows="3"
                className="form-control"
                placeholder="Brief description of symptoms or reason for visit"
                value={formData.reason}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-submit">Confirm Booking</button>
          </form>
        </div>

        {/* Dynamic State Preview Panel (Task 2 Requirement) */}
        <div className="preview-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Live Booking Summary</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>
            Real-time preview demonstrating state changes as you type:
          </p>

          <div className="live-preview">
            <div className="form-group">
              <span className="info-label">Entered Patient Name:</span>
              <div className="info-value preview-highlight">
                {formData.patientName ? formData.patientName : 'Waiting for input...'}
              </div>
            </div>

            <div className="form-group">
              <span className="info-label">Selected Doctor:</span>
              <div className="info-value">
                {selectedDoctor}
              </div>
            </div>

            <div className="form-group">
              <span className="info-label">Scheduled Date & Time:</span>
              <div className="info-value">
                {formData.date || 'YYYY-MM-DD'} at {formData.timeSlot}
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <span className="info-label">Status:</span>
              <span className="status-badge status-pending" style={{ marginTop: '0.25rem' }}>
                pending confirmation
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
