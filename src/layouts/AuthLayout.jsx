import React from 'react';
import { Outlet, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AuthLayout = () => {
  const { user } = useAuth();

  // Redirect if already logged in
  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
      <ToastContainer position="bottom-right" autoClose={3000} theme="light" />
      
      {/* Left side: Editorial Image */}
      <div 
        style={{ 
          flex: '1', 
          backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'none',
        }} 
        className="auth-image-panel"
      />

      {/* Right side: Login/Register Form */}
      <div 
        style={{ 
          flex: '1', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          padding: '40px',
          backgroundColor: 'var(--color-bg)'
        }}
      >
        <div style={{ width: '100%', maxWidth: '400px' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <Link to="/" style={{ fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '4px', textTransform: 'uppercase' }}>
              DRESSGER
            </Link>
          </div>
          
          <Outlet />
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .auth-image-panel {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthLayout;
