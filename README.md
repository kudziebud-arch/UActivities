# UActivities

Student-Based Learning Activities Management Platform

## Overview
UActivities is a production-ready MERN web application for managing student activities, event participation, automatic certificate generation, and role-based dashboards for admins, faculty, and students.

### Features
- JWT authentication with role-based access control
- Admin management console and analytics
- Faculty event creation, CSV participant upload, approval workflow
- Student dashboard with activity timeline and certificate downloads
- Automatic PDF certificate generation with QR verification
- Real-time notifications via Socket.IO
- Leaderboard, badges, gamification, and recommendation support
- Modern React UI with Tailwind CSS, Redux Toolkit, and responsive dashboards

## Tech Stack
- Frontend: React + Vite + Tailwind CSS + Redux Toolkit
- Backend: Node.js + Express.js + MongoDB + Mongoose
- PDF Generation: PDFKit + QR codes
- Email notifications: Nodemailer
- Real-time updates: Socket.IO
- File storage integration: Cloudinary optional

## Setup

### Prerequisites
- Node.js (v18+) installed
- MongoDB running locally on `mongodb://localhost:27017/uactivities`

### 1. Environment Configuration
Environment files are already created with defaults. If needed, update:
- `backend/.env` - Backend configuration
- `frontend/.env` - Frontend configuration (API URL: `http://localhost:5000/api`)

### 2. Install Dependencies
```bash
npm install
```

### 3. Seed Sample Data (Optional)
```bash
cd backend
node seed/sampleData.js
```

## How to Run the App

### Open TWO separate PowerShell terminals:

#### Terminal 1 - Backend:
```powershell
cd c:\Users\Admin\OneDrive\Desktop\UActivities\backend
npm start
```
**Expected output:** `Backend running on http://localhost:5000`

#### Terminal 2 - Frontend:
```powershell
cd c:\Users\Admin\OneDrive\Desktop\UActivities\frontend
npm run dev
```
**Expected output:** `Local: http://localhost:5173/`

### Then:
Open your browser and go to: **http://localhost:5173**

---

## Test Credentials

Use these credentials to test the app immediately:

| Role | Email | Password |
|------|-------|----------|
| **Student** | student@uactivities.app | P@ssw0rd! |
| **Faculty** | faculty@uactivities.app | P@ssw0rd! |
| **Admin** | admin@uactivities.app | P@ssw0rd! |

---

## API Endpoints

### Backend
- Running at `http://localhost:5000`
- API routes:
  - `/api/auth` - Login, register, profile
  - `/api/users` - User management (admin only)
  - `/api/events` - Event CRUD and participation
  - `/api/certificates` - Certificate generation and verification

### Frontend
- Running at `http://localhost:5173`
- Student Dashboard
- Faculty Console (event creation, CSV upload)
- Admin Panel (user management, statistics)

---

## Features by Role

### Student
- View all events
- Register for events
- Download certificates
- View profile and activity history
- Check leaderboard and badges

### Faculty
- Create and manage events
- Upload CSV participant lists
- Approve participation
- Generate certificates for participants

### Admin
- View all system statistics
- Manage users (create, update, delete)
- View reports and analytics
- System-wide configuration

---

## Notes
- Cloudinary storage is optional. If not configured, uploads are handled locally.
- Real-time notifications via Socket.IO work when both servers are running.
- MongoDB must be running before starting the backend.
- If port 5000/5173 are in use, update the PORT in `backend/.env` or specify a different port in the frontend.
