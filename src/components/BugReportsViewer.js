import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './BugReportsViewer.module.css';

const BugReportsViewer = ({ onClose }) => {
  const [bugReports, setBugReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchBugReports();
    fetchStats();
  }, []);

  const fetchBugReports = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/bug-reports');
      setBugReports(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load bug reports');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/bug-reports/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const updateStatus = async (id, newStatus, adminNotes = '') => {
    try {
      await axios.put(`/api/bug-reports/${id}/status`, {
        status: newStatus,
        adminNotes
      });
      fetchBugReports();
      fetchStats();
      setSelectedReport(null);
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: '#ef4444',
      high: '#f97316',
      medium: '#eab308',
      low: '#22c55e'
    };
    return colors[severity] || '#94a3b8';
  };

  const getStatusColor = (status) => {
    const colors = {
      new: '#3b82f6',
      'in-progress': '#f59e0b',
      resolved: '#10b981',
      closed: '#6b7280'
    };
    return colors[status] || '#94a3b8';
  };

  const filteredReports = filter === 'all' 
    ? bugReports 
    : bugReports.filter(r => r.status === filter);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <h2>🐛 Bug Reports</h2>
            {stats && (
              <div className={styles.statsBar}>
                <span className={styles.stat}>Total: {stats.total}</span>
                <span className={styles.stat} style={{ color: '#3b82f6' }}>New: {stats.new}</span>
                <span className={styles.stat} style={{ color: '#f59e0b' }}>In Progress: {stats.inProgress}</span>
                <span className={styles.stat} style={{ color: '#10b981' }}>Resolved: {stats.resolved}</span>
              </div>
            )}
          </div>
          <button className={styles.closeButton} onClick={onClose}>✕</button>
        </div>

        <div className={styles.filters}>
          <button 
            className={filter === 'all' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'new' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('new')}
          >
            New
          </button>
          <button 
            className={filter === 'in-progress' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('in-progress')}
          >
            In Progress
          </button>
          <button 
            className={filter === 'resolved' ? styles.filterActive : styles.filterButton}
            onClick={() => setFilter('resolved')}
          >
            Resolved
          </button>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading bug reports...</div>
        ) : error ? (
          <div className={styles.error}>{error}</div>
        ) : filteredReports.length === 0 ? (
          <div className={styles.empty}>No bug reports found</div>
        ) : (
          <div className={styles.reportsList}>
            {filteredReports.map((report) => (
              <div 
                key={report.id} 
                className={styles.reportCard}
                onClick={() => setSelectedReport(report)}
              >
                <div className={styles.reportHeader}>
                  <div className={styles.reportTitle}>
                    <span 
                      className={styles.severityBadge}
                      style={{ backgroundColor: getSeverityColor(report.severity) }}
                    >
                      {report.severity}
                    </span>
                    <h3>{report.title}</h3>
                  </div>
                  <span 
                    className={styles.statusBadge}
                    style={{ backgroundColor: getStatusColor(report.status) }}
                  >
                    {report.status}
                  </span>
                </div>
                <div className={styles.reportMeta}>
                  <span>📧 {report.email}</span>
                  <span>📁 {report.category}</span>
                  <span>📅 {new Date(report.submittedAt).toLocaleString()}</span>
                </div>
                <p className={styles.reportDescription}>
                  {report.description.substring(0, 150)}
                  {report.description.length > 150 && '...'}
                </p>
              </div>
            ))}
          </div>
        )}

        {selectedReport && (
          <div className={styles.detailOverlay} onClick={() => setSelectedReport(null)}>
            <div className={styles.detailModal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.detailHeader}>
                <h3>{selectedReport.title}</h3>
                <button className={styles.closeButton} onClick={() => setSelectedReport(null)}>✕</button>
              </div>
              
              <div className={styles.detailContent}>
                <div className={styles.detailRow}>
                  <strong>Severity:</strong>
                  <span 
                    className={styles.severityBadge}
                    style={{ backgroundColor: getSeverityColor(selectedReport.severity) }}
                  >
                    {selectedReport.severity}
                  </span>
                </div>
                <div className={styles.detailRow}>
                  <strong>Status:</strong>
                  <span 
                    className={styles.statusBadge}
                    style={{ backgroundColor: getStatusColor(selectedReport.status) }}
                  >
                    {selectedReport.status}
                  </span>
                </div>
                <div className={styles.detailRow}>
                  <strong>Category:</strong>
                  <span>{selectedReport.category}</span>
                </div>
                <div className={styles.detailRow}>
                  <strong>Email:</strong>
                  <span>{selectedReport.email}</span>
                </div>
                <div className={styles.detailRow}>
                  <strong>Submitted:</strong>
                  <span>{new Date(selectedReport.submittedAt).toLocaleString()}</span>
                </div>
                {selectedReport.url && (
                  <div className={styles.detailRow}>
                    <strong>URL:</strong>
                    <a href={selectedReport.url} target="_blank" rel="noopener noreferrer">
                      {selectedReport.url}
                    </a>
                  </div>
                )}
                {selectedReport.browser && (
                  <div className={styles.detailRow}>
                    <strong>Browser:</strong>
                    <span>{selectedReport.browser}</span>
                  </div>
                )}
                
                <div className={styles.detailSection}>
                  <strong>Description:</strong>
                  <p>{selectedReport.description}</p>
                </div>
                
                {selectedReport.steps && (
                  <div className={styles.detailSection}>
                    <strong>Steps to Reproduce:</strong>
                    <p>{selectedReport.steps}</p>
                  </div>
                )}
                
                {selectedReport.adminNotes && (
                  <div className={styles.detailSection}>
                    <strong>Admin Notes:</strong>
                    <p>{selectedReport.adminNotes}</p>
                  </div>
                )}
              </div>

              <div className={styles.actions}>
                <button 
                  className={styles.actionButton}
                  style={{ backgroundColor: '#f59e0b' }}
                  onClick={() => updateStatus(selectedReport.id, 'in-progress')}
                  disabled={selectedReport.status === 'in-progress'}
                >
                  Mark In Progress
                </button>
                <button 
                  className={styles.actionButton}
                  style={{ backgroundColor: '#10b981' }}
                  onClick={() => updateStatus(selectedReport.id, 'resolved')}
                  disabled={selectedReport.status === 'resolved'}
                >
                  Mark Resolved
                </button>
                <button 
                  className={styles.actionButton}
                  style={{ backgroundColor: '#6b7280' }}
                  onClick={() => updateStatus(selectedReport.id, 'closed')}
                  disabled={selectedReport.status === 'closed'}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BugReportsViewer;
