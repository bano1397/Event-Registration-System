// src/pages/RoleSelection.jsx
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './RoleSelection.css'; // custom CSS for gradient animation

const RoleSelection = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('');

  const handleRoleSelection = (role) => {
    setSelectedRole(role);
    if (role === 'user') {
      navigate('/user/home');
    } else if (role === 'admin') {
      navigate('/admin/login');
    }
  };

  return (
    <div className="min-h-screen animated-gradient flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M8 7V3a4 4 0 118 0v4m-4 12v-2m-6 2h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-4">
            Event Registration System
          </h1>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto drop-shadow">
            Welcome! Please select your role to continue to the appropriate dashboard.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* User Role Card */}
          <div 
            className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 ${
              selectedRole === 'user' ? 'ring-4 ring-green-400' : ''
            }`}
            onClick={() => handleRoleSelection('user')}
          >
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 shadow-inner">
                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Student/User</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Browse upcoming events, register for workshops, and manage your registrations.
              </p>
              <ul className="text-left space-y-3 mb-8">
                {['View all upcoming events','Register for events instantly','Get confirmation emails','Receive event reminders'].map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 text-lg">
                Continue as Student
              </button>
            </div>
          </div>

          {/* Admin Role Card */}
          <div 
            className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 ${
              selectedRole === 'admin' ? 'ring-4 ring-blue-400' : ''
            }`}
            onClick={() => handleRoleSelection('admin')}
          >
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-6 shadow-inner">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0V9a2 2 0 012-2h4a2 2 0 012 2v12M7 7h6m-6 4h6m-6 4h6" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Admin/Teacher</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Manage events, view all registrations, and oversee the registration system.
              </p>
              <ul className="text-left space-y-3 mb-8">
                {['Create and manage events','View all registrations','Export registration data','Analytics dashboard'].map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 text-lg">
                Continue as Admin
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-100 font-medium drop-shadow">
            Secure • Fast • Easy to Use
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
