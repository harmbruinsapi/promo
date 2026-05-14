import React, { useState } from 'react';
import styles from './AdminLogin.module.css';

const AdminLogin = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simple authentication with two admin users for testing two-person approval
    const validUsers = [
      { username: 'admin', password: 'admin123' },
      { username: 'admin2', password: 'admin123' }
    ];

    const validUser = validUsers.find(
      user => user.username === username && user.password === password
    );

    if (validUser) {
      // Store in sessionStorage (temporary, you'll add JWT later)
      sessionStorage.setItem('adminAuthenticated', 'true');
      sessionStorage.setItem('adminUsername', username);
      onLoginSuccess();
    } else {
      setError('Invalid username or password');
      setLoading(false);
    }
  };

  return (
    <div className={styles['admin-login-container']}>
      <div className={styles['admin-login-box']}>
        <div className={styles['login-header']}>
          <h1>🔐 Admin Dashboard</h1>
          <p>SynergyTechHub Deployment Management</p>
        </div>

        <form onSubmit={handleSubmit} className={styles['login-form']}>
          <div className={styles['form-group']}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
              autoFocus
            />
          </div>

          <div className={styles['form-group']}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          {error && <div className={styles['error-message']}>{error}</div>}

          <button type="submit" className={styles['login-button']} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className={styles['login-footer']}>
          <p>Default credentials:</p>
          <p>👤 <strong>admin</strong> / admin123</p>
          <p>👤 <strong>admin2</strong> / admin123</p>
          <p className={styles['security-note']}>⚠️ Two users for testing two-person approval workflow</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
