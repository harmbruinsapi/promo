import React, { useState, useEffect } from 'react';
import ModernAdminLogin from '../components/ModernAdminLogin';
import ModernServerDashboard from '../components/ModernServerDashboard';

const ModernAdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [requiresMFA, setRequiresMFA] = useState(false);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if already authenticated
    const authenticated = localStorage.getItem('adminAuthenticated');
    const storedUsername = localStorage.getItem('adminUsername');
    const mfaVerified = localStorage.getItem('adminMFAVerified');
    
    if (authenticated === 'true' && mfaVerified === 'true') {
      setIsAuthenticated(true);
      setUsername(storedUsername || 'Admin');
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (user: string, needsMFA: boolean) => {
    setUsername(user);
    if (needsMFA) {
      setRequiresMFA(true);
    } else {
      setIsAuthenticated(true);
    }
  };

  const handleMFASuccess = () => {
    setRequiresMFA(false);
    setIsAuthenticated(true);
    localStorage.setItem('adminMFAVerified', 'true');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminUsername');
    localStorage.removeItem('adminMFAVerified');
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setRequiresMFA(false);
    setUsername('');
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1e40af 100%)',
        color: '#fff',
        fontSize: '20px',
        fontWeight: '600'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid rgba(255,255,255,0.3)',
            borderTop: '4px solid #fff',
            borderRadius: '50%',
            margin: '0 auto 20px',
            animation: 'spin 1s linear infinite'
          }}></div>
          Loading Administration Portal...
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <ModernAdminLogin
        onLoginSuccess={handleLoginSuccess}
        onMFASuccess={handleMFASuccess}
        requiresMFA={requiresMFA}
        username={username}
      />
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1e40af 100%)',
      position: 'relative'
    }}>
      {/* Professional Header */}
      <header style={{
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)'
          }}>
            ⚡
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '1.75rem',
              color: '#fff',
              fontWeight: '700',
              letterSpacing: '-0.5px'
            }}>
              SynergyTechHub Admin
            </h1>
            <p style={{
              margin: 0,
              fontSize: '0.875rem',
              color: 'rgba(255, 255, 255, 0.6)',
              fontWeight: '500'
            }}>
              Server Monitoring & Infrastructure Management
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* User Badge */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.5rem 1.25rem',
            background: 'rgba(59, 130, 246, 0.15)',
            borderRadius: '12px',
            border: '1px solid rgba(59, 130, 246, 0.3)'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              fontWeight: '700',
              color: '#fff'
            }}>
              {username.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem' }}>
                {username}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>
                Administrator
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              color: '#ef4444',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              padding: '0.625rem 1.5rem',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.875rem',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.25)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontSize: '1.1rem' }}>🚪</span>
            Logout
          </button>
        </div>
      </header>

      {/* Main Dashboard */}
      <ModernServerDashboard username={username} />
    </div>
  );
};

export default ModernAdminPage;
