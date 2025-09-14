// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/AdminLayout';
import RoleSelection from '../pages/RoleSelection';
import HomePage from '../pages/user/HomePage';
import EventsListPage from '../pages/user/EventsListPage';
import RegisterPage from '../pages/user/RegisterPage';
import SuccessPage from '../pages/user/SuccessPage';
import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ViewRegistrations from '../pages/admin/ViewRegistrations';
import ProtectedRoute from './ProtectedRoute';
import LoginPage from '../pages/user/LoginPage';


const AppRoutes = () => {
  return (
    <Routes>
      {/* Root redirects to role selection */}
      <Route path="/" element={<RoleSelection />} />
      
      {/* User Routes */}
<Route path="/user" element={<UserLayout />}>
  <Route index element={<Navigate to="/user/home" replace />} />
  <Route path="home" element={<HomePage />} />
  <Route path="events" element={<EventsListPage />} />
  <Route path="register/:eventId" element={<RegisterPage />} />
  <Route path="login" element={<LoginPage />} />   {/* ✅ fixed */}
  <Route path="success" element={<SuccessPage />} />
</Route>


      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/login" replace />} />
        <Route path="login" element={<AdminLogin />} />
        <Route 
          path="dashboard" 
          element={
            <ProtectedRoute requireAdmin>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="registrations" 
          element={
            <ProtectedRoute requireAdmin>
              <ViewRegistrations />
            </ProtectedRoute>
          } 
        />
      </Route>

      {/* Fallback for any unmatched routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;