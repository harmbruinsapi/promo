import React, { useState, useEffect } from 'react';
import styles from './PendingDeletions.module.css';

const PendingDeletions = ({ onClose, onRefresh }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending'); // pending, approved, all
  const [approverName, setApproverName] = useState('');
  const [rejecterName, setRejecterName] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);

  const PROVISIONING_API = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${PROVISIONING_API}/api/deletion-requests?status=${filter}`);
      const data = await response.json();
      setRequests(data.requests || []);
    } catch (error) {
      console.error('Failed to fetch deletion requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const parseErrorMessage = async (response, fallbackMessage) => {
    try {
      const result = await response.json();
      return result.error || fallbackMessage;
    } catch (parseError) {
      return fallbackMessage;
    }
  };

  const submitDecision = async (requestId, decision, payload, successMessage, failureMessage, resetState) => {
    try {
      const response = await fetch(`${PROVISIONING_API}/api/deletion-requests/${requestId}/${decision}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(await parseErrorMessage(response, failureMessage));
      }

      alert(successMessage);
      resetState();
      fetchRequests();
      if (onRefresh) onRefresh();
    } catch (error) {
      alert(`❌ ${failureMessage}: ${error.message}`);
    }
  };

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 10000); // Refresh every 10s
    return () => clearInterval(interval);
  }, [filter]);

  const handleApprove = async (requestId) => {
    if (!approverName || approverName.trim().length < 2) {
      alert('Please enter your full name (minimum 2 characters)');
      return;
    }

    await submitDecision(
      requestId,
      'approve',
      { approverName },
      `✅ Deletion approved!\n\nRequest ID: ${requestId}\nApprover: ${approverName}`,
      'Failed to approve deletion',
      () => {
        setApproverName('');
        setSelectedRequest(null);
      }
    );
  };

  const handleReject = async (requestId) => {
    if (!rejecterName || rejecterName.trim().length < 2) {
      alert('Please enter your full name (minimum 2 characters)');
      return;
    }

    if (!rejectionReason || rejectionReason.trim().length < 10) {
      alert('Please enter a rejection reason (minimum 10 characters)');
      return;
    }


    await submitDecision(
      requestId,
      'reject',
      { rejecterName, rejectionReason },
      `❌ Deletion rejected!\n\nRequest ID: ${requestId}\nRejecter: ${rejecterName}`,
      'Failed to reject deletion',
      () => {
        setRejecterName('');
        setRejectionReason('');
        setSelectedRequest(null);
      }
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: '#f59e0b',
      approved: '#10b981',
      rejected: '#ef4444',
      executed: '#6b7280'
    };
    return (
      <span style={{
        background: colors[status] || '#6b7280',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'uppercase'
      }}>
        {status}
      </span>
    );
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <h2>🗑️ Pending Deletions</h2>
            <p>Review and approve/reject stack deletion requests</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.filters}>
          <button 
            className={filter === 'pending' ? styles.filterActive : styles.filterBtn}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={filter === 'approved' ? styles.filterActive : styles.filterBtn}
            onClick={() => setFilter('approved')}
          >
            Approved
          </button>
          <button 
            className={filter === 'all' ? styles.filterActive : styles.filterBtn}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button className={styles.refreshBtn} onClick={fetchRequests}>
            🔄 Refresh
          </button>
        </div>

        <div className={styles.content}>
          {loading ? (
            <div className={styles.loading}>Loading requests...</div>
          ) : requests.length === 0 ? (
            <div className={styles.empty}>No deletion requests found</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Subdomain</th>
                  <th>Status</th>
                  <th>Requested By</th>
                  <th>Requested At</th>
                  <th>Reason</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td className={styles.subdomain}>{request.subdomain}</td>
                    <td>{getStatusBadge(request.status)}</td>
                    <td>
                      <div>{request.requester.name}</div>
                      <small style={{color: '#94a3b8'}}>{request.requester.ip}</small>
                    </td>
                    <td className={styles.date}>{formatDate(request.createdAt)}</td>
                    <td className={styles.reason}>
                      <details>
                        <summary>{request.reason.substring(0, 30)}...</summary>
                        <div style={{marginTop: '8px', lineHeight: 1.5}}>{request.reason}</div>
                      </details>
                    </td>
                    <td>
                      {request.status === 'pending' && (
                        <div style={{display: 'flex', gap: '8px'}}>
                          <button
                            className={styles.approveBtn}
                            onClick={() => setSelectedRequest(request.id)}
                          >
                            ✓ Approve
                          </button>
                          <button
                            className={styles.rejectBtn}
                            onClick={() => setSelectedRequest(`reject_${request.id}`)}
                          >
                            ✕ Reject
                          </button>
                        </div>
                      )}
                      {request.status === 'approved' && (
                        <span style={{color: '#10b981'}}>✓ Ready for execution</span>
                      )}
                      {request.status === 'executed' && (
                        <span style={{color: '#6b7280'}}>Completed</span>
                      )}
                      {request.status === 'rejected' && (
                        <span style={{color: '#ef4444'}}>Rejected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Approve Modal */}
        {selectedRequest && !selectedRequest.startsWith('reject_') && (
          <div className={styles.actionModal}>
            <div className={styles.actionModalContent}>
              <h3>✓ Approve Deletion Request</h3>
              <p>Request ID: <code>{selectedRequest}</code></p>
              <div className={styles.formGroup}>
                <label>Your Full Name *</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={approverName}
                  onChange={(e) => setApproverName(e.target.value)}
                  className={styles.input}
                />
                <small>Your identity will be recorded in the audit log</small>
              </div>
              <div style={{display: 'flex', gap: '12px', marginTop: '20px'}}>
                <button 
                  className={styles.confirmBtn}
                  onClick={() => handleApprove(selectedRequest)}
                >
                  Approve Deletion
                </button>
                <button 
                  className={styles.cancelBtn}
                  onClick={() => {
                    setSelectedRequest(null);
                    setApproverName('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reject Modal */}
        {selectedRequest && selectedRequest.startsWith('reject_') && (
          <div className={styles.actionModal}>
            <div className={styles.actionModalContent}>
              <h3>✕ Reject Deletion Request</h3>
              <p>Request ID: <code>{selectedRequest.replace('reject_', '')}</code></p>
              <div className={styles.formGroup}>
                <label>Your Full Name *</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={rejecterName}
                  onChange={(e) => setRejecterName(e.target.value)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Rejection Reason *</label>
                <textarea
                  placeholder="Explain why this deletion request is being rejected (minimum 10 characters)"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className={styles.textarea}
                  rows="3"
                />
              </div>
              <div style={{display: 'flex', gap: '12px', marginTop: '20px'}}>
                <button 
                  className={styles.rejectConfirmBtn}
                  onClick={() => handleReject(selectedRequest.replace('reject_', ''))}
                >
                  Reject Deletion
                </button>
                <button 
                  className={styles.cancelBtn}
                  onClick={() => {
                    setSelectedRequest(null);
                    setRejecterName('');
                    setRejectionReason('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingDeletions;
