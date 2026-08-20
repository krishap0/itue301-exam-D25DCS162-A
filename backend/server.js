const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// ==========================================
// TASK 3: Custom Request Logger Middleware
// Format: [METHOD] [PATH] [TIMESTAMP]
// ==========================================
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.path} [${timestamp}]`);
  next();
};

// Apply logger globally
app.use(requestLogger);

// In-Memory Data Storage (Task 3 Requirement)
let doctorsList = [
  { id: 1, name: 'Dr. Sarah Connor', email: 'sarah.connor@medcare.com', specialisation: 'Cardiology', available: true },
  { id: 2, name: 'Dr. John Smith', email: 'john.smith@medcare.com', specialisation: 'Neurology', available: true },
  { id: 3, name: 'Dr. Emily Watson', email: 'emily.watson@medcare.com', specialisation: 'Pediatrics', available: false },
  { id: 4, name: 'Dr. Robert Bruce', email: 'robert.bruce@medcare.com', specialisation: 'Orthopedics', available: true }
];

let appointmentsList = [
  {
    id: 1,
    patientName: 'Alice Johnson',
    doctorName: 'Dr. Sarah Connor',
    date: '2026-08-25',
    timeSlot: '10:00 AM',
    status: 'confirmed',
    reason: 'Routine checkup'
  },
  {
    id: 2,
    patientName: 'Bob Williams',
    doctorName: 'Dr. John Smith',
    date: '2026-08-26',
    timeSlot: '02:30 PM',
    status: 'pending',
    reason: 'Headache consultation'
  }
];

// ==========================================
// REST API ENDPOINTS (Task 3)
// ==========================================

// GET /api/v1/doctors - Return all doctors
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({
    success: true,
    count: doctorsList.length,
    data: doctorsList
  });
});

// GET /api/v1/appointments - Return all appointments
app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({
    success: true,
    count: appointmentsList.length,
    data: appointmentsList
  });
});

// POST /api/v1/appointments - Create a new appointment
app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const { patientName, doctorName, date, timeSlot, status, reason } = req.body;

    if (!patientName || !doctorName || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: patientName, doctorName, date, and timeSlot are required.'
      });
    }

    const newAppointment = {
      id: appointmentsList.length + 1,
      patientName,
      doctorName,
      date,
      timeSlot,
      status: status || 'pending',
      reason: reason || 'General consultation'
    };

    appointmentsList.push(newAppointment);

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: newAppointment
    });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// TASK 5: MongoDB + Mongoose Schema Operations & Validation
// ==========================================

// POST /api/v1/db/patients - Create a Patient in MongoDB
app.post('/api/v1/db/patients', async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Patient created in MongoDB successfully',
      data: patient
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/db/appointments - Create an Appointment in MongoDB
app.post('/api/v1/db/appointments', async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Appointment created in MongoDB successfully',
      data: appointment
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/db/test-validation - Demonstrates Mongoose Validation Failure Handling
app.get('/api/v1/db/test-validation', async (req, res, next) => {
  try {
    // Intentionally create invalid patient to trigger validation error
    const invalidPatient = new Patient({
      name: '', // missing required name
      email: 'invalid-email-format',
      bloodGroup: 'INVALID_GROUP', // invalid enum
      age: 25
    });

    await invalidPatient.save();
    res.json({ success: true, data: invalidPatient });
  } catch (err) {
    next(err);
  }
});

// Helper route to check server health
app.get('/', (req, res) => {
  res.send('MedCare Plus Hospital Appointment API Server is Running');
});

// ==========================================
// TASK 3: Global Error-Handling Middleware
// Structured JSON response instead of exposing raw error stack
// ==========================================
app.use((err, req, res, next) => {
  console.error('API Error:', err.message);

  let statusCode = err.statusCode || 500;
  let errorMessage = err.message || 'Internal Server Error';

  // Format Mongoose Validation Errors gracefully
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(err.errors).map(val => val.message);
    errorMessage = `Validation Error: ${messages.join(', ')}`;
  }

  // Handle Mongoose Duplicate Key Error (e.g., email unique constraint)
  if (err.code === 11000) {
    statusCode = 400;
    errorMessage = 'Duplicate field value entered. Field must be unique.';
  }

  res.status(statusCode).json({
    success: false,
    error: errorMessage
  });
});

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hospital_db';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log(`Connected to MongoDB successfully: ${MONGO_URI}`);
  })
  .catch((err) => {
    console.warn(`MongoDB Connection Warning: ${err.message}. Server running with in-memory data fallback.`);
  });

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
