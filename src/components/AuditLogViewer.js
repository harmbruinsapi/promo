import React, { useState, useEffect } from 'react';
import styles from './AuditLogViewer.module.css';

const AuditLogViewer = ({ onClose }) => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    action: 'all',
    subdomain: '',
    dateFrom: '',
    dateTo: ''
  });

  const PROVISIONING_API = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';

  // Fetch audit logs
  const fetchLogs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${PROVISIONING_API}/api/audit-logs?limit=500`);
      if (!response.ok) throw new Error('Failed to fetch audit logs');
      const data = await response.json();
      setLogs(data.logs || []);
      setFilteredLogs(data.logs || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching audit logs:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...logs];

    // Filter by action
    if (filters.action !== 'all') {
      filtered = filtered.filter(log => log.action === filters.action);
    }

    // Filter by subdomain
    if (filters.subdomain) {
      filtered = filtered.filter(log => 
        log.subdomain.toLowerCase().includes(filters.subdomain.toLowerCase())
      );
    }

    // Filter by date range
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter(log => new Date(log.timestamp) >= fromDate);
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999); // End of day
      filtered = filtered.filter(log => new Date(log.timestamp) <= toDate);
    }

    setFilteredLogs(filtered);
  }, [filters, logs]);

  // Format date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  // Get action color
  const getActionColor = (action) => {
    if (action.includes('APPROVED')) return '#f59e0b';
    if (action.includes('EXECUTED') || action.includes('DELETE')) return '#ef4444';
    if (action.includes('PROVISION') && !action.includes('DEPROVISION')) return '#10b981';
    return '#3b82f6';
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Timestamp', 'Action', 'Subdomain', 'Approver Name', 'Approver IP', 'Reason', 'ID'];
    const rows = filteredLogs.map(log => [
      formatDate(log.timestamp),
      log.action,
      log.subdomain,
      log.approverName,
      log.approverIp,
      log.reason,
      log.id
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className={styles['viewer-overlay']}>
        <div className={styles['viewer']}>
          <div className={styles['loading']}>Loading audit logs...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles['viewer-overlay']} onClick={onClose}>
      <div className={styles['viewer']} onClick={(e) => e.stopPropagation()}>
        <div className={styles['viewer-header']}>
          <div>
            <h2>📋 Audit Logs</h2>
            <p className={styles['subtitle']}>
              Showing {filteredLogs.length} of {logs.length} entries
            </p>
          </div>
          <div className={styles['header-actions']}>
            <button onClick={exportToCSV} className={styles['export-btn']}>
              📥 Export CSV
            </button>
            <button onClick={fetchLogs} className={styles['refresh-btn']}>
              🔄 Refresh
            </button>
            <button onClick={onClose} className={styles['close-btn']}>
              ✕
            </button>
          </div>
        </div>

        {error && (
          <div className={styles['error-box']}>
            ⚠️ Error: {error}
          </div>
        )}

        {/* Filters */}
        <div className={styles['filters']}>
          <div className={styles['filter-group']}>
            <label>Action Type</label>
            <select
              value={filters.action}
              onChange={(e) => setFilters({...filters, action: e.target.value})}
              className={styles['filter-select']}
            >
              <option value="all">All Actions</option>
              <option value="DEPROVISION_APPROVED">Deprovision Approved</option>
              <option value="DEPROVISION_EXECUTED">Deprovision Executed</option>
              <option value="PROVISION_STARTED">Provision Started</option>
              <option value="PROVISION_COMPLETED">Provision Completed</option>
            </select>
          </div>

          <div className={styles['filter-group']}>
            <label>Subdomain</label>
            <input
              type="text"
              placeholder="Search subdomain..."
              value={filters.subdomain}
              onChange={(e) => setFilters({...filters, subdomain: e.target.value})}
              className={styles['filter-input']}
            />
          </div>

          <div className={styles['filter-group']}>
            <label>From Date</label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
              className={styles['filter-input']}
            />
          </div>

          <div className={styles['filter-group']}>
            <label>To Date</label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
              className={styles['filter-input']}
            />
          </div>

          <button
            onClick={() => setFilters({ action: 'all', subdomain: '', dateFrom: '', dateTo: '' })}
            className={styles['clear-filters-btn']}
          >
            Clear Filters
          </button>
        </div>

        {/* Logs Table */}
        <div className={styles['logs-container']}>
          {filteredLogs.length === 0 ? (
            <div className={styles['no-logs']}>
              No audit logs found matching the current filters.
            </div>
          ) : (
            <table className={styles['logs-table']}>
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Action</th>
                  <th>Subdomain</th>
                  <th>Approver</th>
                  <th>IP Address</th>
                  <th>Reason</th>
                  <th>ID</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, index) => (
                  <tr key={index}>
                    <td className={styles['timestamp']}>{formatDate(log.timestamp)}</td>
                    <td>
                      <span 
                        className={styles['action-badge']}
                        style={{ backgroundColor: getActionColor(log.action) }}
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className={styles['subdomain']}>{log.subdomain}</td>
                    <td>{log.approverName}</td>
                    <td className={styles['ip']}>{log.approverIp}</td>
                    <td className={styles['reason']}>
                      <details>
                        <summary>{log.reason.substring(0, 30)}...</summary>
                        <div className={styles['reason-full']}>{log.reason}</div>
                      </details>
                    </td>
                    <td className={styles['log-id']}>
                      <code>{log.id.substring(0, 20)}...</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuditLogViewer;
