// src/layouts/AdminLayout.jsx
import { Outlet, useLocation } from 'react-router-dom';
import AdminHeader from '../components/admin/AdminHeader';
import Footer from '../components/common/Footer';

const AdminLayout = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/admin/login';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Only show header if not on login page */}
      {!isLoginPage && <AdminHeader />}
      
      <main className={`flex-1 ${!isLoginPage ? 'container mx-auto px-4 py-8' : ''}`}>
        <Outlet />
      </main>
      
      {/* Only show footer if not on login page */}
      {!isLoginPage && <Footer />}
    </div>
  );
};

export default AdminLayout;