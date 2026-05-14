import React, { useState, useEffect } from 'react';
import styles from './PipelineManager.module.css';

const PipelineManager = ({ onClose }) => {
  const [workflows, setWorkflows] = useState([]);
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [triggering, setTriggering] = useState(false);
  const [selectedWorkflowInputs, setSelectedWorkflowInputs] = useState({});

  const REPO_OWNER = 'harmbruinsapi';
  const REPO_NAME = 'synergytechhub';

  useEffect(() => {
    fetchWorkflows();
    fetchRecentRuns();
    const interval = setInterval(fetchRecentRuns, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchWorkflows = async () => {
    try {
      const response = await fetch('/api/github/workflows?action=list');
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setWorkflows(data.workflows || []);
    } catch (err) {
      console.error('Failed to fetch workflows:', err);
      setError(`Failed to load workflows: ${err.message}`);
    }
  };

  const fetchRecentRuns = async () => {
    try {
      const response = await fetch('/api/github/workflows?action=runs');
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setRuns(data.workflow_runs || []);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch runs:', err);
      setError(`Failed to load pipeline runs: ${err.message}`);
      setLoading(false);
    }
  };

  const triggerWorkflow = async (workflowId, workflowName) => {
    if (!confirm(`Are you sure you want to trigger "${workflowName}"?`)) {
      return;
    }

    setTriggering(true);
    setError('');

    try {
      const response = await fetch(`/api/github/workflows?action=trigger&workflowId=${workflowId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ref: 'main',
          inputs: selectedWorkflowInputs[workflowId] || {}
        })
      });

      const data = await response.json();

      if (data.success) {
        setError(''); // Clear any previous errors
        alert(`✅ Workflow "${workflowName}" triggered successfully!`);
        setTimeout(fetchRecentRuns, 3000);
      } else {
        throw new Error(data.error || 'Failed to trigger workflow');
      }
    } catch (err) {
      setError(`❌ Failed to trigger workflow: ${err.message}`);
    } finally {
      setTriggering(false);
    }
  };

  const getStatusIcon = (status, conclusion) => {
    if (status === 'in_progress' || status === 'queued') return '🔄';
    if (conclusion === 'success') return '✅';
    if (conclusion === 'failure') return '❌';
    if (conclusion === 'cancelled') return '🚫';
    return '⏸️';
  };

  const getStatusColor = (status, conclusion) => {
    if (status === 'in_progress' || status === 'queued') return '#f59e0b';
    if (conclusion === 'success') return '#10b981';
    if (conclusion === 'failure') return '#ef4444';
    if (conclusion === 'cancelled') return '#6b7280';
    return '#94a3b8';
  };

  const formatDuration = (startedAt, completedAt) => {
    if (!startedAt || !completedAt) return '-';
    const duration = new Date(completedAt) - new Date(startedAt);
    const minutes = Math.floor(duration / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return (
      <div className={styles.overlay} onClick={onClose}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <div className={styles.loading}>Loading pipelines...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>🚀 GitHub Actions Pipelines</h2>
          <button onClick={onClose} className={styles.closeButton}>×</button>
        </div>

        {error && (
          <div className={styles.error}>{error}</div>
        )}

        <div className={styles.content}>
          <div className={styles.section}>
            <h3>Available Workflows</h3>
            <div className={styles.workflowsList}>
              {workflows.length === 0 ? (
                <div className={styles.emptyState}>No workflows found</div>
              ) : (
                workflows.map(workflow => (
                  <div key={workflow.id} className={styles.workflowCard}>
                    <div className={styles.workflowInfo}>
                      <span className={styles.workflowName}>{workflow.name}</span>
                      <span className={styles.workflowPath}>{workflow.path}</span>
                      <span className={styles.workflowState}>
                        {workflow.state === 'active' ? '🟢 Active' : '🔴 Disabled'}
                      </span>
                    </div>
                    <div className={styles.workflowActions}>
                      <button
                        onClick={() => triggerWorkflow(workflow.id, workflow.name)}
                        disabled={triggering || workflow.state !== 'active'}
                        className={styles.triggerButton}
                        style={{
                          opacity: workflow.state !== 'active' ? 0.5 : 1,
                          cursor: workflow.state !== 'active' ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {triggering ? '⏳ Triggering...' : '▶️ Trigger Workflow'}
                      </button>
                      <a 
                        href={`https://github.com/${REPO_OWNER}/${REPO_NAME}/actions/workflows/${workflow.path.split('/').pop()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.viewButton}
                      >
                        View on GitHub →
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>Recent Pipeline Runs</h3>
              <button onClick={fetchRecentRuns} className={styles.refreshButton}>
                🔄 Refresh
              </button>
            </div>
            <div className={styles.runsList}>
              {runs.map(run => (
                <div key={run.id} className={styles.runCard}>
                  <div className={styles.runStatus}>
                    <span 
                      className={styles.statusIcon}
                      style={{ color: getStatusColor(run.status, run.conclusion) }}
                    >
                      {getStatusIcon(run.status, run.conclusion)}
                    </span>
                  </div>
                  <div className={styles.runInfo}>
                    <div className={styles.runName}>
                      <strong>{run.name}</strong>
                      <span className={styles.runBranch}>#{run.run_number} on {run.head_branch}</span>
                    </div>
                    <div className={styles.runMeta}>
                      <span>{formatDate(run.created_at)}</span>
                      {run.conclusion && (
                        <>
                          <span>•</span>
                          <span>Duration: {formatDuration(run.run_started_at, run.updated_at)}</span>
                        </>
                      )}
                      <span>•</span>
                      <span>by {run.actor?.login || 'unknown'}</span>
                    </div>
                  </div>
                  <a 
                    href={run.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.viewButton}
                  >
                    View →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PipelineManager;
