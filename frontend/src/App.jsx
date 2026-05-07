import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { io } from 'socket.io-client';
import { setNotification } from './features/notifications/notificationSlice';
import { fetchProfile } from './features/auth/authSlice';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import FacultyPage from './pages/FacultyPage';
import StudentProfile from './pages/StudentProfile';
import EventDetailPage from './pages/EventDetailPage';
import CertificateValidationPage from './pages/CertificateValidationPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('uactivitiesToken');
    if (token) {
      dispatch(fetchProfile());
    }
  }, [dispatch]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    const socketUrl = apiUrl.replace(/\/api\/?$/, '');
    const socket = io(socketUrl);
    socket.on('eventCreated', (event) => {
      dispatch(setNotification({ title: 'New event added', message: event.title }));
    });
    socket.on('certificateGenerated', ({ eventId }) => {
      dispatch(setNotification({ title: 'Certificate ready', message: `Certificate generated for event ${eventId}` }));
    });
    socket.on('participationApproved', () => {
      dispatch(setNotification({ title: 'Participation approved', message: 'A student participation has been approved.' }));
    });

    return () => socket.disconnect();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPage /></ProtectedRoute>} />
        <Route path="/faculty" element={<ProtectedRoute role="faculty"><FacultyPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><StudentProfile /></ProtectedRoute>} />
        <Route path="/events/:id" element={<ProtectedRoute><EventDetailPage /></ProtectedRoute>} />
        <Route path="/verify/:qrCode" element={<CertificateValidationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
