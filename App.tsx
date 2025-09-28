import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Directory from './pages/Directory';
import Events from './pages/Events';
import EventDetailPage from './pages/EventDetailPage';
import Forums from './pages/Forums';
import Mentorship from './pages/Mentorship';
import Fundraising from './pages/Fundraising';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Header from './components/Header';
import { UserRole } from './types';
import AlumniDashboard from './pages/AlumniDashboard';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import StudentDashboard from './pages/StudentDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Sidebar from './components/Sidebar';
import FacultyDashboard from './pages/FacultyDashboard';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <HashRouter>
          <Main />
        </HashRouter>
      </DataProvider>
    </AuthProvider>
  );
};

const Main: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    // Public routes without the sidebar/header layout
    return (
      <main>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    );
  }

  // Authenticated routes with the sidebar/header layout
  return (
    <div className="h-screen flex bg-gray-100 font-roboto">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:eventId" element={<EventDetailPage />} />
            <Route path="/forums" element={<Forums />} />
            <Route path="/mentorship" element={<Mentorship />} />
            <Route path="/fundraising" element={<Fundraising />} />
            <Route
              path="/admin"
              element={user.role === UserRole.Admin ? <AdminDashboard /> : <Navigate to="/" />}
            />
            <Route
              path="/alumni-dashboard"
              element={user.role === UserRole.Alumni ? <AlumniDashboard /> : <Navigate to="/" />}
            />
            <Route
              path="/student-dashboard"
              element={user.role === UserRole.Student ? <StudentDashboard /> : <Navigate to="/" />}
            />
             <Route
              path="/faculty-dashboard"
              element={user.role === UserRole.Student ? <FacultyDashboard /> : <Navigate to="/" />}
            />
            <Route
              path="/recruiter-dashboard"
              element={user.role === UserRole.Recruiter ? <RecruiterDashboard /> : <Navigate to="/" />}
            />
            {/* Redirect logged-in users away from public pages */}
            <Route path="/login" element={<Navigate to="/" />} />
            <Route path="/signup" element={<Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
