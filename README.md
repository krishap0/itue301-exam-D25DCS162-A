# MedCare Plus - Hospital Appointment System

**Course**: ITUE301 — Advanced Web Development Frameworks  
**Practical Exam**: SET A — Open-Book Practical Examination  
**Roll Number**: D25DCS162  
**Tech Stack**: React + Express.js + MongoDB (Mongoose)

---

## Project Structure Overview

```
itue301-exam-D25DCS162-A/
│
├── frontend/             # React Frontend Application
│   ├── src/
│   │   ├── components/   # Reusable components (Navbar, AppointmentCard)
│   │   ├── pages/        # Page views (HomePage, DoctorsPage, BookingPage)
│   │   ├── App.jsx       # React Router setup
│   │   └── main.jsx
│   └── package.json
│
├── backend/              # Express.js REST API Server
│   ├── models/           # Mongoose Data Schemas (Patient, Doctor, Appointment)
│   ├── server.js         # REST endpoints & middleware
│   └── package.json
│
├── .env.example          # Template environment variables
├── .gitignore
└── README.md             # Setup and run instructions
```

---

## 1. Required Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hospital_db
```

---

## 2. Backend Setup & Run Command

1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Start the Express server:
   ```bash
   node server.js
   # OR
   npm start
   ```
   *The Express server runs on `http://localhost:5000`.*

---

## 3. Frontend Setup & Run Command

1. Open a second terminal window and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Run the React development server:
   ```bash
   npm run dev
   ```
   *The React web application opens on `http://localhost:5173`.*

---

## 4. MongoDB Setup & Validation

- Ensure local MongoDB service is running on `mongodb://127.0.0.1:27017` or update `MONGO_URI` in `.env` to your MongoDB Atlas connection string.
- Mongoose schemas with validation rules for `Patient`, `Doctor`, and `Appointment` are automatically enforced.
- Test validation failures at endpoint `GET /api/v1/db/test-validation` to verify clean JSON error output.

---

## 5. API Endpoints Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/doctors` | Returns list of all doctors |
| `GET` | `/api/v1/appointments` | Returns list of all appointments |
| `POST` | `/api/v1/appointments` | Creates a new appointment |
| `POST` | `/api/v1/db/patients` | Creates a Patient in MongoDB |
| `POST` | `/api/v1/db/appointments` | Creates an Appointment in MongoDB |
| `GET` | `/api/v1/db/test-validation` | Demonstrates Mongoose validation error response |
