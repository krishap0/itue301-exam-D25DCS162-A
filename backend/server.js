const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

require('dotenv').config({
  path: path.join(__dirname, '../.env')
});

const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const app = express();
const PORT = process.env.PORT || 5000;

// ==========================================
// MIDDLEWARE
// ==========================================

// Enable CORS
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// ==========================================
// TASK 3: Custom Request Logger Middleware
// Format: [METHOD] [PATH] [TIMESTAMP]
// ==========================================

const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();

  console.log(
    `[${req.method}] ${req.path} [${timestamp}]`
  );

  next();
};

// Apply logger globally
app.use(requestLogger);

// ==========================================
// IN-MEMORY DATA STORAGE
// TASK 3 REQUIREMENT
// ==========================================

let doctorsList = [
  {
    id: 1,
    name: 'Dr. Sarah Connor',
    email: 'sarah.connor@medcare.com',
    specialisation: 'Cardiology',
    available: true
  },
  {
    id: 2,
    name: 'Dr. John Smith',
    email: 'john.smith@medcare.com',
    specialisation: 'Neurology',
    available: true
  },
  {
    id: 3,
    name: 'Dr. Emily Watson',
    email: 'emily.watson@medcare.com',
    specialisation: 'Pediatrics',
    available: false
  },
  {
    id: 4,
    name: 'Dr. Robert Bruce',
    email: 'robert.bruce@medcare.com',
    specialisation: 'Orthopedics',
    available: true
  }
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
// TASK 3: REST API ENDPOINTS
// ==========================================

// ------------------------------------------
// GET /api/v1/doctors
// Return all doctors
// ------------------------------------------

app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({
    success: true,
    count: doctorsList.length,
    data: doctorsList
  });
});

// ------------------------------------------
// GET /api/v1/appointments
// Return all in-memory appointments
// ------------------------------------------

app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({
    success: true,
    count: appointmentsList.length,
    data: appointmentsList
  });
});

// ------------------------------------------
// POST /api/v1/appointments
// Create appointment in memory
// ------------------------------------------

app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const {
      patientName,
      doctorName,
      date,
      timeSlot,
      status,
      reason
    } = req.body;

    // Validation
    if (!patientName || !doctorName || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        error:
          'Missing required fields: patientName, doctorName, date, and timeSlot are required.'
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
// TASK 5:
// MongoDB + Mongoose Schema Operations
// & Validation
// ==========================================

// ------------------------------------------
// POST /api/v1/db/patients
// Create a Patient in MongoDB
// ------------------------------------------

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

// ------------------------------------------
// GET /api/v1/db/appointments
// Get all appointments from MongoDB
// ------------------------------------------

app.get('/api/v1/db/appointments', async (req, res, next) => {
  try {

    const appointments = await Appointment.find()
      .populate('patientId')
      .populate('doctorId');

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments
    });

  } catch (err) {
    next(err);
  }
});

// ------------------------------------------
// POST /api/v1/db/appointments
// Create an Appointment in MongoDB
// ------------------------------------------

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

// ==========================================
// TASK 5:
// MONGODB VALIDATION TEST
// ==========================================

// GET /api/v1/db/test-validation
// Demonstrates Mongoose Validation Failure Handling

app.get('/api/v1/db/test-validation', async (req, res, next) => {
  try {

    // Intentionally invalid patient
    // This should trigger Mongoose validation errors

    const invalidPatient = new Patient({
      name: '',
      email: 'invalid-email-format',
      bloodGroup: 'INVALID_GROUP',
      age: 25
    });

    await invalidPatient.save();

    res.json({
      success: true,
      data: invalidPatient
    });

  } catch (err) {
    next(err);
  }
});

// ==========================================
// HEALTH CHECK ROUTE
// ==========================================

app.get('/', (req, res) => {
  res.send(
    'MedCare Plus Hospital Appointment API Server is Running'
  );
});

// ==========================================
// TASK 3:
// GLOBAL ERROR-HANDLING MIDDLEWARE
// ==========================================

app.use((err, req, res, next) => {

  console.error('API Error:', err.message);

  let statusCode = err.statusCode || 500;
  let errorMessage = err.message || 'Internal Server Error';

  // ----------------------------------------
  // Mongoose Validation Error
  // ----------------------------------------

  if (err.name === 'ValidationError') {

    statusCode = 400;

    const messages = Object.values(err.errors)
      .map(val => val.message);

    errorMessage =
      `Validation Error: ${messages.join(', ')}`;
  }

  // ----------------------------------------
  // Duplicate Key Error
  // ----------------------------------------

  if (err.code === 11000) {

    statusCode = 400;

    errorMessage =
      'Duplicate field value entered. Field must be unique.';
  }

  // ----------------------------------------
  // Send structured JSON error
  // ----------------------------------------

  res.status(statusCode).json({
    success: false,
    error: errorMessage
  });
});

// ==========================================
// MONGODB CONNECTION
// ==========================================

const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb://127.0.0.1:27017/hospital_db';

mongoose.connect(MONGO_URI)

  .then(() => {

    console.log(
      `Connected to MongoDB successfully: ${MONGO_URI}`
    );

  })

  .catch((err) => {

    console.warn(
      `MongoDB Connection Warning: ${err.message}. ` +
      `Server running with in-memory data fallback.`
    );

  });

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

  console.log(
    `Server listening on port ${PORT}`
  );

});