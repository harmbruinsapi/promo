import React, { useState } from 'react';
import styles from './BugReport.module.css';

const BugReport = ({ onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'medium',
    category: 'bug',
    email: '',
    url: '',
    browser: '',
    steps: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      // Submit to provisioning service API
      const PROVISIONING_API = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';
      const response = await fetch(`${PROVISIONING_API}/api/bug-reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit bug report');
      }

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to submit bug report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (success) {
    return (
      <div className={styles['bug-report-overlay']} onClick={onClose}>
        <div className={styles['bug-report-modal']} onClick={(e) => e.stopPropagation()}>
          <div className={styles['success-message']}>
            <div className={styles['success-icon']}>✓</div>
            <h2>Report Submitted</h2>
            <p>Thank you for helping us improve Zayvon.</p>
            <p>We'll review your report and get back to you soon.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles['bug-report-overlay']} onClick={onClose}>
      <div className={styles['bug-report-modal']} onClick={(e) => e.stopPropagation()}>
        <div className={styles['modal-header']}>
          <div className={styles['header-content']}>
            <svg width="50" height="50" viewBox="0 0 140 140" className={styles['modal-logo']}>
              <defs>
                <linearGradient id="bugLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffb44d" />
                  <stop offset="50%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#c2410c" />
                </linearGradient>
                <linearGradient id="bugAiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fed7aa" />
                  <stop offset="50%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
                <filter id="bugGlow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g transform="translate(70, 70)">
                <path
                  d="M 0,-25 L 22,-12.5 L 22,12.5 L 0,25 L -22,12.5 L -22,-12.5 Z"
                  fill="none"
                  stroke="url(#bugLogoGrad)"
                  strokeWidth="2.5"
                  filter="url(#bugGlow)"
                />
                <circle r="10" fill="url(#bugAiGrad)" filter="url(#bugGlow)" />
                <circle r="8" fill="#fff7ed" />
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="url(#bugAiGrad)"
                  fontSize="14"
                  fontWeight="900"
                  filter="url(#bugGlow)"
                >Z</text>
              </g>
            </svg>
            <div>
              <h2>Report an Issue</h2>
              <p>Tell us what blocked the workflow</p>
            </div>
          </div>
          <button className={styles['close-button']} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className={styles['bug-form']}>
          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Bug Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Brief description of the issue"
              />
            </div>
          </div>

          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Severity *</label>
              <select
                value={formData.severity}
                onChange={(e) => handleChange('severity', e.target.value)}
                required
              >
                <option value="low">Low - Minor inconvenience</option>
                <option value="medium">Medium - Affects functionality</option>
                <option value="high">High - Major issue</option>
                <option value="critical">Critical - System unusable</option>
              </select>
            </div>
            <div className={styles['form-group']}>
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                required
              >
                <option value="bug">Bug</option>
                <option value="feature">Feature Request</option>
                <option value="improvement">Improvement</option>
                <option value="ui">UI/UX Issue</option>
                <option value="performance">Performance</option>
                <option value="security">Security</option>
              </select>
            </div>
          </div>

          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Detailed description of the issue..."
                rows="4"
              />
            </div>
          </div>

          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Steps to Reproduce</label>
              <textarea
                value={formData.steps}
                onChange={(e) => handleChange('steps', e.target.value)}
                placeholder="1. Go to...&#10;2. Click on...&#10;3. See error..."
                rows="3"
              />
            </div>
          </div>

          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Your Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="your@email.com"
              />
            </div>
            <div className={styles['form-group']}>
              <label>Browser</label>
              <input
                type="text"
                value={formData.browser}
                onChange={(e) => handleChange('browser', e.target.value)}
                placeholder="Chrome, Firefox, Safari..."
              />
            </div>
          </div>

          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label>Page URL (if applicable)</label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => handleChange('url', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          {error && (
            <div className={styles['error-message']}>
              {error}
            </div>
          )}

          <div className={styles['form-actions']}>
            <button type="button" onClick={onClose} className={styles['cancel-button']}>
              Cancel
            </button>
            <button type="submit" disabled={submitting} className={styles['submit-button']}>
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BugReport;
