import React, { useState, useEffect, useCallback } from 'react';

interface ServerDashboardProps {
  username: string;
}

const ModernServerDashboard: React.FC<ServerDashboardProps> = ({ username }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'containers' | 'disk' | 'security' | 'ai'>('overview');
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30); // seconds
  
  // Data states
  const [containers, setContainers] = useState<any[]>([]);
  const [disks, setDisks] = useState<any[]>([]);
  const [system, setSystem] = useState<any>({});
  const [folders, setFolders] = useState<any[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<any[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

  // Fetch all dashboard data
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      const response = await fetch(`${API_BASE}/api/admin/monitoring/dashboard`, { headers });
      
      if (response.ok) {
        const data = await response.json();
        setContainers(data.containers || []);
        setDisks(data.disks || []);
        setSystem(data.system || {});
        setFolders(data.folders || []);
        setVulnerabilities(data.vulnerabilities || []);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, [API_BASE]);

  // Fetch AI analysis
  const fetchAIAnalysis = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_BASE}/api/admin/monitoring/ai-analysis`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAiAnalysis(data);
      }
    } catch (error) {
      console.error('Error fetching AI analysis:', error);
    }
  };

  // Control container (start/stop/restart)
  const controlContainer = async (containerId: string, action: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_BASE}/api/admin/monitoring/containers/${containerId}/action`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action })
      });
      
      if (response.ok) {
        await fetchDashboardData();
      }
    } catch (error) {
      console.error(`Error ${action} container:`, error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(fetchDashboardData, refreshInterval * 1000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchDashboardData]);

  // Calculate statistics
  const runningContainers = containers.filter(c => c.health === 'healthy').length;
  const stoppedContainers = containers.length - runningContainers;
  const criticalDisks = disks.filter(d => d.status === 'critical').length;
  const criticalVulns = vulnerabilities.filter(v => v.severity === 'critical').length;
  
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return '#10b981';
      case 'warning': return '#f59e0b';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'healthy': return '✓';
      case 'warning': return '⚠';
      case 'critical': return '✕';
      default: return '?';
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1600px', margin: '0 auto' }}>
      {/* Top Bar with Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {/* System Health Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '16px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: `2px solid ${getHealthColor(system.overallHealth || 'unknown')}`
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: `${getHealthColor(system.overallHealth || 'unknown')}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              color: getHealthColor(system.overallHealth || 'unknown')
            }}>
              {getHealthIcon(system.overallHealth || 'unknown')}
            </div>
            <div style={{
              padding: '4px 12px',
              borderRadius: '8px',
              background: `${getHealthColor(system.overallHealth || 'unknown')}20`,
              color: getHealthColor(system.overallHealth || 'unknown'),
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase'
            }}>
              {system.overallHealth || 'Unknown'}
            </div>
          </div>
          <h3 style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            System Health
          </h3>
          <div style={{ marginTop: '0.75rem' }}>
            <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '4px' }}>
              Load: <strong>{system.loadAverage1m || '0.00'}</strong>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569' }}>
              Memory: <strong>{system.memoryPercentage || 'N/A'}</strong>
            </div>
          </div>
        </div>

        {/* Containers Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '16px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: '2px solid #3b82f6'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(59, 130, 246, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              🐳
            </div>
            <div style={{
              padding: '4px 12px',
              borderRadius: '8px',
              background: 'rgba(59, 130, 246, 0.1)',
              color: '#3b82f6',
              fontSize: '0.75rem',
              fontWeight: '700'
            }}>
              {containers.length} TOTAL
            </div>
          </div>
          <h3 style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Docker Containers
          </h3>
          <div style={{ marginTop: '0.75rem', display: 'flex', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10b981' }}>{runningContainers}</span>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Running</div>
            </div>
            <div>
              <span style={{ fontSize: '1.5rem', fontWeight: '700', color: '#6b7280' }}>{stoppedContainers}</span>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Stopped</div>
            </div>
          </div>
        </div>

        {/* Disk Usage Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '16px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: criticalDisks > 0 ? '2px solid #ef4444' : '2px solid #8b5cf6'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(139, 92, 246, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              💾
            </div>
            {criticalDisks > 0 && (
              <div style={{
                padding: '4px 12px',
                borderRadius: '8px',
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                fontSize: '0.75rem',
                fontWeight: '700'
              }}>
                {criticalDisks} CRITICAL
              </div>
            )}
          </div>
          <h3 style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Disk Storage
          </h3>
          <div style={{ marginTop: '0.75rem' }}>
            {disks.slice(0, 2).map((disk, idx) => (
              <div key={idx} style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                  <span style={{ color: '#475569' }}>{disk.mountPoint}</span>
                  <strong style={{ color: disk.status === 'critical' ? '#ef4444' : '#64748b' }}>
                    {disk.usePercentage}
                  </strong>
                </div>
                <div style={{
                  height: '4px',
                  background: '#e2e8f0',
                  borderRadius: '2px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: disk.usePercentage,
                    background: disk.status === 'critical' ? '#ef4444' : disk.status === 'warning' ? '#f59e0b' : '#10b981',
                    transition: 'width 0.3s'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          borderRadius: '16px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: criticalVulns > 0 ? '2px solid #ef4444' : '2px solid #10b981'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: criticalVulns > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              🛡️
            </div>
            <div style={{
              padding: '4px 12px',
              borderRadius: '8px',
              background: criticalVulns > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
              color: criticalVulns > 0 ? '#ef4444' : '#10b981',
              fontSize: '0.75rem',
              fontWeight: '700'
            }}>
              {vulnerabilities.length} ISSUES
            </div>
          </div>
          <h3 style={{ margin: 0, fontSize: '0.875rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Security Status
          </h3>
          <div style={{ marginTop: '0.75rem' }}>
            <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '4px' }}>
              Critical: <strong style={{ color: '#ef4444' }}>{criticalVulns}</strong>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#475569' }}>
              Total: <strong>{vulnerabilities.length}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.98)',
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: '2rem',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '600' }}>
            Last Updated: {lastUpdate.toLocaleTimeString()}
          </span>
          {loading && (
            <div style={{
              width: '20px',
              height: '20px',
              border: '3px solid #e2e8f0',
              borderTop: '3px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569' }}>
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#3b82f6' }}
            />
            Auto Refresh
          </label>

          <button
            onClick={fetchDashboardData}
            disabled={loading}
            style={{
              padding: '10px 20px',
              background: loading ? '#94a3b8' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: '600',
              fontSize: '0.875rem',
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              if (!loading) e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            🔄 Refresh Now
          </button>

          <button
            onClick={fetchAIAnalysis}
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.875rem',
              boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            🤖 AI Analysis
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        borderBottom: '2px solid #e2e8f0',
        overflowX: 'auto'
      }}>
        {[
          { id: 'overview', label: 'Overview', icon: '📊' },
          { id: 'containers', label: 'Containers', icon: '🐳' },
          { id: 'disk', label: 'Storage', icon: '💾' },
          { id: 'security', label: 'Security', icon: '🛡️' },
          { id: 'ai', label: 'AI Insights', icon: '🤖' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              padding: '1rem 1.5rem',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === tab.id ? '3px solid #3b82f6' : '3px solid transparent',
              color: activeTab === tab.id ? '#3b82f6' : '#64748b',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.95rem',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
            onMouseOver={(e) => {
              if (activeTab !== tab.id) e.currentTarget.style.color = '#3b82f6';
            }}
            onMouseOut={(e) => {
              if (activeTab !== tab.id) e.currentTarget.style.color = '#64748b';
            }}
          >
            <span style={{ marginRight: '0.5rem' }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area - Will be continued in next part */}
      {activeTab === 'overview' && (
        <OverviewTab 
          system={system}
          containers={containers}
          disks={disks}
          folders={folders}
          vulnerabilities={vulnerabilities}
        />
      )}

      {activeTab === 'containers' && (
        <ContainersTab 
          containers={containers}
          onControl={controlContainer}
        />
      )}

      {activeTab === 'disk' && (
        <DiskTab 
          disks={disks}
          folders={folders}
        />
      )}

      {activeTab === 'security' && (
        <SecurityTab 
          vulnerabilities={vulnerabilities}
        />
      )}

      {activeTab === 'ai' && (
        <AITab 
          analysis={aiAnalysis}
          onRefresh={fetchAIAnalysis}
        />
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

// Overview Tab Component
const OverviewTab: React.FC<any> = ({ system, containers, disks, folders, vulnerabilities }) => (
  <div style={{ display: 'grid', gap: '1.5rem' }}>
    <div style={{
      background: 'rgba(255, 255, 255, 0.98)',
      borderRadius: '16px',
      padding: '2rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
        System Information
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <InfoCard label="CPU Cores" value={system.cpuCores || 'N/A'} />
        <InfoCard label="CPU Model" value={system.cpuModel || 'Unknown'} />
        <InfoCard label="Uptime" value={system.uptime || 'N/A'} />
        <InfoCard label="Memory Total" value={system.memoryTotal || 'N/A'} />
        <InfoCard label="Memory Used" value={system.memoryUsed || 'N/A'} />
        <InfoCard label="Memory Free" value={system.memoryFree || 'N/A'} />
      </div>
    </div>

    <div style={{
      background: 'rgba(255, 255, 255, 0.98)',
      borderRadius: '16px',
      padding: '2rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
        Top Folders by Size
      </h2>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {folders.slice(0, 5).map((folder: any, idx: number) => (
          <div key={idx} style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '1rem',
            background: '#f8fafc',
            borderRadius: '12px',
            border: '1px solid #e2e8f0'
          }}>
            <span style={{ color: '#475569', fontWeight: '500' }}>{folder.path}</span>
            <strong style={{ color: '#1e293b' }}>{folder.sizeFormatted}</strong>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Info Card Component
const InfoCard: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{
    padding: '1rem',
    background: '#f8fafc',
    borderRadius: '12px',
    border: '1px solid #e2e8f0'
  }}>
    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
      {label}
    </div>
    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1e293b' }}>
      {value}
    </div>
  </div>
);

// Containers Tab - Will be in next file part
const ContainersTab: React.FC<any> = ({ containers, onControl }) => (
  <div style={{
    background: 'rgba(255, 255, 255, 0.98)',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  }}>
    <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
      Docker Containers ({containers.length})
    </h2>
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
            <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Container</th>
            <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Status</th>
            <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Image</th>
            <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>CPU</th>
            <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Memory</th>
            <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {containers.map((container: any, idx: number) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '12px' }}>
                <div style={{ fontWeight: '600', color: '#1e293b' }}>{container.name}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{container.id}</div>
              </td>
              <td style={{ padding: '12px' }}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  background: container.health === 'healthy' ? '#10b98120' : '#6b728020',
                  color: container.health === 'healthy' ? '#10b981' : '#6b7280'
                }}>
                  {container.status}
                </span>
              </td>
              <td style={{ padding: '12px', fontSize: '0.875rem', color: '#475569' }}>{container.image}</td>
              <td style={{ padding: '12px', fontSize: '0.875rem', color: '#475569' }}>{container.cpuPercentage || 'N/A'}</td>
              <td style={{ padding: '12px', fontSize: '0.875rem', color: '#475569' }}>{container.memoryUsage || 'N/A'}</td>
              <td style={{ padding: '12px' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {container.health === 'healthy' ? (
                    <>
                      <button onClick={() => onControl(container.id, 'restart')} style={actionButtonStyle}>🔄</button>
                      <button onClick={() => onControl(container.id, 'stop')} style={actionButtonStyle}>⏸</button>
                    </>
                  ) : (
                    <button onClick={() => onControl(container.id, 'start')} style={actionButtonStyle}>▶️</button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const actionButtonStyle: React.CSSProperties = {
  padding: '6px 12px',
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '0.875rem',
  transition: 'all 0.2s'
};

// Disk Tab
const DiskTab: React.FC<any> = ({ disks, folders }) => (
  <div style={{ display: 'grid', gap: '1.5rem' }}>
    <div style={{
      background: 'rgba(255, 255, 255, 0.98)',
      borderRadius: '16px',
      padding: '2rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
        Filesystem Usage
      </h2>
      {disks.map((disk: any, idx: number) => (
        <div key={idx} style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: '600', color: '#475569' }}>{disk.mountPoint}</span>
            <span style={{ color: disk.status === 'critical' ? '#ef4444' : '#64748b', fontWeight: '700' }}>
              {disk.used} / {disk.size} ({disk.usePercentage})
            </span>
          </div>
          <div style={{
            height: '8px',
            background: '#e2e8f0',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: disk.usePercentage,
              background: disk.status === 'critical' ? '#ef4444' : disk.status === 'warning' ? '#f59e0b' : '#10b981',
              transition: 'width 0.3s'
            }}></div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
            Filesystem: {disk.filesystem}
          </div>
        </div>
      ))}
    </div>

    <div style={{
      background: 'rgba(255, 255, 255, 0.98)',
      borderRadius: '16px',
      padding: '2rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
        Directory Sizes
      </h2>
      {folders.map((folder: any, idx: number) => (
        <div key={idx} style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '1rem',
          marginBottom: '0.75rem',
          background: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <span style={{ color: '#475569', fontWeight: '500' }}>{folder.path}</span>
          <strong style={{ color: '#1e293b' }}>{folder.sizeFormatted}</strong>
        </div>
      ))}
    </div>
  </div>
);

// Security Tab
const SecurityTab: React.FC<any> = ({ vulnerabilities }) => (
  <div style={{
    background: 'rgba(255, 255, 255, 0.98)',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  }}>
    <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
      Security Vulnerabilities ({vulnerabilities.length})
    </h2>
    {vulnerabilities.length === 0 ? (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1e293b' }}>No vulnerabilities found</h3>
        <p style={{ margin: 0 }}>Your system appears to be secure</p>
      </div>
    ) : (
      <div style={{ display: 'grid', gap: '1rem' }}>
        {vulnerabilities.map((vuln: any, idx: number) => {
          const severityColors = {
            critical: '#ef4444',
            high: '#f59e0b',
            medium: '#eab308',
            low: '#64748b'
          };
          const color = severityColors[vuln.severity as keyof typeof severityColors] || '#64748b';

          return (
            <div key={idx} style={{
              padding: '1.5rem',
              background: '#f8fafc',
              borderRadius: '12px',
              border: `2px solid ${color}20`,
              borderLeft: `4px solid ${color}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#1e293b' }}>
                  {vuln.title}
                </h3>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  background: `${color}20`,
                  color: color,
                  textTransform: 'uppercase'
                }}>
                  {vuln.severity}
                </span>
              </div>
              <p style={{ margin: '0 0 1rem 0', color: '#475569', fontSize: '0.95rem' }}>
                {vuln.description}
              </p>
              <div style={{
                padding: '1rem',
                background: 'rgba(59, 130, 246, 0.05)',
                borderRadius: '8px',
                border: '1px solid rgba(59, 130, 246, 0.1)'
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#3b82f6', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                  Recommendation
                </div>
                <div style={{ color: '#475569', fontSize: '0.9rem' }}>
                  {vuln.recommendation}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
);

// AI Tab
const AITab: React.FC<any> = ({ analysis, onRefresh }) => (
  <div style={{
    background: 'rgba(255, 255, 255, 0.98)',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
        🤖 AI-Powered Analysis
      </h2>
      <button
        onClick={onRefresh}
        style={{
          padding: '10px 20px',
          background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
          color: '#fff',
          border: 'none',
          borderRadius: '10px',
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '0.875rem'
        }}
      >
        Generate New Analysis
      </button>
    </div>

    {!analysis ? (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
        <p>Click "Generate New Analysis" to get AI-powered insights</p>
      </div>
    ) : (
      <div>
        <div style={{
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #f59e0b20, #ef444420)',
          borderRadius: '12px',
          border: '2px solid #f59e0b40',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            whiteSpace: 'pre-wrap',
            fontSize: '1rem',
            lineHeight: '1.8',
            color: '#1e293b'
          }}>
            {analysis.summary}
          </div>
        </div>

        <div style={{ fontSize: '0.875rem', color: '#64748b', textAlign: 'center' }}>
          Analysis generated at {new Date(analysis.timestamp).toLocaleString()}
        </div>
      </div>
    )}
  </div>
);

export default ModernServerDashboard;
