import React, { useState, useEffect } from 'react';
import PipelineManager from './PipelineManager';

const DeploymentDashboard = () => {
  const [activeView, setActiveView] = useState('monitoring'); // 'monitoring' or 'provision'
  const [provisioning, setProvisioning] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerStatus, setCustomerStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showPipelines, setShowPipelines] = useState(false);
  const [containerView, setContainerView] = useState('all'); // 'all' or 'selected'
  const [allContainers, setAllContainers] = useState([]);
  const [identityStatus, setIdentityStatus] = useState({
    checked: false,
    running: false,
    containerName: '',
    networkHint: '',
    lastCheckedAt: null,
    error: ''
  });
  const [checkingIdentity, setCheckingIdentity] = useState(false);
  const [provisionForm, setProvisionForm] = useState({
    subdomain: '',
    companyName: '',
    email: '',
    phone: '',
    plan: 'basic',
    password: ''
  });

  // API base URL - use nginx proxy path in production, environment variable for development
  // In production: nginx proxies /provisioning/* to http://localhost:3500/*
  const API_BASE_URL = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || '/provisioning';

  // Fetch customers list
  const fetchCustomers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/customers`);
      if (response.ok) {
        const data = await response.json();
        setCustomers(data.customers || []);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  // Fetch ALL containers across all customers
  const fetchAllContainers = async () => {
    setLoading(true);
    try {
      console.log(`[DeploymentDashboard] Fetching all containers`);
      console.log(`[DeploymentDashboard] API URL: ${API_BASE_URL}/api/containers/all`);

      const response = await fetch(`${API_BASE_URL}/api/containers/all`);
      console.log(`[DeploymentDashboard] Response status:`, response.status);

      if (response.ok) {
        const data = await response.json();
        console.log(`[DeploymentDashboard] All containers data:`, data);
        console.log(`[DeploymentDashboard] Total containers:`, data.containers?.length || 0);
        setAllContainers(data.containers || []);
      } else {
        const errorText = await response.text();
        console.error(`[DeploymentDashboard] API error: ${response.status} - ${errorText}`);
        setNotification({
          message: `❌ Failed to fetch all containers: ${response.status}`,
          type: 'error'
        });
        setAllContainers([]);
        setTimeout(() => setNotification({ message: '', type: '' }), 5000);
      }
    } catch (error) {
      console.error('[DeploymentDashboard] Error fetching all containers:', error);
      setNotification({
        message: `❌ Network error: ${error.message}. Check if provisioning service is running.`,
        type: 'error'
      });
      setAllContainers([]);
      setTimeout(() => setNotification({ message: '', type: '' }), 5000);
    } finally {
      setLoading(false);
    }
  };

  const checkSharedIdentityStatus = async () => {
    setCheckingIdentity(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/containers/all`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const containers = data.containers || [];
      const identityContainer = containers.find((container) => {
        const name = (container.name || '').toLowerCase();
        const fullName = (container.fullName || '').toLowerCase();
        return name.includes('user-management') || fullName.includes('user-management');
      });

      setIdentityStatus({
        checked: true,
        running: Boolean(identityContainer?.running),
        containerName: identityContainer?.name || identityContainer?.fullName || 'user-management',
        networkHint: identityContainer?.network || '',
        lastCheckedAt: new Date().toISOString(),
        error: ''
      });
    } catch (error) {
      setIdentityStatus({
        checked: true,
        running: false,
        containerName: 'user-management',
        networkHint: '',
        lastCheckedAt: new Date().toISOString(),
        error: error.message
      });
    } finally {
      setCheckingIdentity(false);
    }
  };

  // Fetch specific customer status
  const fetchCustomerStatus = async (subdomain) => {
    setLoading(true);
    try {
      console.log(`[DeploymentDashboard] Fetching status for: ${subdomain}`);
      console.log(`[DeploymentDashboard] API URL: ${API_BASE_URL}/api/customers/${subdomain}/status`);

      const response = await fetch(`${API_BASE_URL}/api/customers/${subdomain}/status`);
      console.log(`[DeploymentDashboard] Response status:`, response.status);

      if (response.ok) {
        const data = await response.json();
        console.log(`[DeploymentDashboard] Customer status data:`, data);
        console.log(`[DeploymentDashboard] Containers count:`, data.containers?.length || 0);
        setCustomerStatus(data);
      } else {
        const errorText = await response.text();
        console.error(`[DeploymentDashboard] API error: ${response.status} - ${errorText}`);
        setNotification({
          message: `❌ Failed to fetch customer status: ${response.status}`,
          type: 'error'
        });
        setCustomerStatus(null);
        setTimeout(() => setNotification({ message: '', type: '' }), 5000);
      }
    } catch (error) {
      console.error('[DeploymentDashboard] Error fetching customer status:', error);
      setNotification({
        message: `❌ Network error: ${error.message}. Check if provisioning service is running.`,
        type: 'error'
      });
      setCustomerStatus(null);
      setTimeout(() => setNotification({ message: '', type: '' }), 5000);
    } finally {
      setLoading(false);
    }
  };

  // Auto-refresh effect
  useEffect(() => {
    if (activeView === 'monitoring') {
      fetchCustomers();
      
      // Fetch all containers on initial load if in 'all' view
      if (containerView === 'all') {
        fetchAllContainers();
      }

      if (autoRefresh) {
        const interval = setInterval(() => {
          fetchCustomers();
          if (containerView === 'all') {
            fetchAllContainers();
          } else if (selectedCustomer) {
            fetchCustomerStatus(selectedCustomer);
          }
        }, 30000); // Refresh every 30 seconds

        return () => clearInterval(interval);
      }
    }
  }, [activeView, autoRefresh, selectedCustomer, containerView]);

  useEffect(() => {
    if (activeView === 'provision') {
      checkSharedIdentityStatus();
    }
  }, [activeView]);

  const handleSelectCustomer = (subdomain) => {
    setSelectedCustomer(subdomain);
    setContainerView('selected');
    fetchCustomerStatus(subdomain);
  };

  const handleViewAllContainers = () => {
    setContainerView('all');
    setSelectedCustomer(null);
    fetchAllContainers();
  };

  const handleProvisionCustomer = async (e) => {
    e.preventDefault();
    setProvisioning(true);

    try {
      if (identityStatus.checked && !identityStatus.running) {
        setNotification({
          message: '❌ Shared user-management service is not running. Start shared identity first, then retry provisioning.',
          type: 'error'
        });
        setProvisioning(false);
        setTimeout(() => setNotification({ message: '', type: '' }), 6000);
        return;
      }

      // GitHub token - configured via environment variable
      const githubToken = process.env.REACT_APP_GITHUB_TOKEN || process.env.NEXT_PUBLIC_GITHUB_TOKEN;

      if (!githubToken || githubToken === 'your-github-token-here') {
        setNotification({
          message: '⚠️ GitHub token not configured. Please contact administrator.',
          type: 'error'
        });
        setProvisioning(false);
        setTimeout(() => setNotification({ message: '', type: '' }), 5000);
        return;
      }

      // Call GitHub API directly to trigger workflow
      const response = await fetch('https://api.github.com/repos/harmbruinsapi/synergytechhub/actions/workflows/provision-customer-stack.yml/dispatches', {
        method: 'POST',
        headers: {
          'Accept': 'application/vnd.github+json',
          'Authorization': `Bearer ${githubToken}`,
          'X-GitHub-Api-Version': '2022-11-28',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ref: 'main',
          inputs: {
            subdomain: provisionForm.subdomain,
            companyName: provisionForm.companyName,
            email: provisionForm.email,
            phone: provisionForm.phone || '',
            plan: provisionForm.plan,
            username: provisionForm.email,
            password: provisionForm.password
          }
        })
      });

      if (response.ok || response.status === 204) {
        setNotification({
          message: `✅ Provisioning workflow triggered for ${provisionForm.subdomain}! Your instance will be ready in a few minutes.`,
          type: 'success'
        });
        setProvisionForm({
          subdomain: '',
          companyName: '',
          email: '',
          phone: '',
          plan: 'basic',
          password: ''
        });

        // Switch to monitoring view after 2 seconds
        setTimeout(() => {
          setActiveView('monitoring');
          fetchCustomers();
        }, 2000);
      } else {
        const errorText = await response.text();
        setNotification({
          message: `❌ Failed to trigger workflow: ${response.status} - ${errorText}`,
          type: 'error'
        });
      }
    } catch (error) {
      setNotification({
        message: `❌ Error calling GitHub API: ${error.message}`,
        type: 'error'
      });
    } finally {
      setProvisioning(false);
      setTimeout(() => setNotification({ message: '', type: '' }), 5000);
    }
  };

  // Render monitoring view with Docker container status
  const renderMonitoringView = () => (
    <div style={{ display: 'flex', gap: '20px', height: 'calc(100vh - 200px)' }}>
      {/* Left Panel - Customer List */}
      <div style={{
        flex: '0 0 320px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b' }}>
            Customer Stacks
          </h2>
          <button
            onClick={() => containerView === 'all' ? fetchAllContainers() : fetchCustomers()}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              padding: '4px'
            }}
            title="Refresh"
          >
            🔄
          </button>
        </div>

        <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={(e) => setAutoRefresh(e.target.checked)}
            id="autoRefresh"
            style={{ width: '16px', height: '16px' }}
          />
          <label htmlFor="autoRefresh" style={{ fontSize: '14px', color: '#64748b' }}>
            Auto-refresh (30s)
          </label>
        </div>

        <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px' }}>
          📦 {customers.length} stacks deployed
        </div>

        {/* View Toggle Button */}
        <button
          onClick={handleViewAllContainers}
          style={{
            width: '100%',
            padding: '12px 16px',
            marginBottom: '16px',
            background: containerView === 'all' ? 
              'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' : 
              'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            color: containerView === 'all' ? '#fff' : '#1e293b',
            border: '2px solid',
            borderColor: containerView === 'all' ? '#3b82f6' : '#e2e8f0',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          🐳 View All Containers
          {containerView === 'all' && <span style={{ fontSize: '12px' }}>✓</span>}
        </button>

        {customers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
            <div style={{ fontSize: '16px' }}>No customer stacks yet</div>
            <div style={{ fontSize: '14px', marginTop: '8px' }}>
              Provision your first customer to get started
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {customers.map((customer) => (
              <div
                key={customer.subdomain}
                onClick={() => handleSelectCustomer(customer.subdomain)}
                style={{
                  background: selectedCustomer === customer.subdomain ?
                    'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' : '#f8fafc',
                  color: selectedCustomer === customer.subdomain ? '#fff' : '#1e293b',
                  padding: '16px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  border: '2px solid',
                  borderColor: selectedCustomer === customer.subdomain ? '#3b82f6' : '#e2e8f0',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontWeight: '600', fontSize: '16px', marginBottom: '4px' }}>
                  {customer.companyName}
                </div>
                <div style={{
                  fontSize: '14px',
                  opacity: 0.8,
                  marginBottom: '8px'
                }}>
                  {customer.subdomain}.synergytechhub.com
                </div>
                <div style={{
                  fontSize: '12px',
                  opacity: 0.7,
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span>📊 {customer.plan}</span>
                  <span>🚀 {customer.ports?.frontend || 'N/A'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Panel - Customer Details with Docker Containers */}
      <div style={{
        flex: 1,
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        overflowY: 'auto'
      }}>
        {containerView === 'all' ? (
          // ALL CONTAINERS VIEW
          loading ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                <div style={{ fontSize: '16px', color: '#64748b' }}>Loading all containers...</div>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '2px solid #e2e8f0' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b', marginBottom: '8px' }}>
                  🐳 All Docker Containers
                </h2>
                <p style={{ color: '#64748b', fontSize: '14px' }}>
                  Viewing containers across all customer stacks
                </p>
              </div>

              {!allContainers || allContainers.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '48px 24px',
                  background: '#fef2f2',
                  border: '2px dashed #fca5a5',
                  borderRadius: '12px',
                  color: '#dc2626'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
                  <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                    No containers found
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    No customer stacks are currently provisioned or containers are not running.
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    marginBottom: '24px',
                    flexWrap: 'wrap'
                  }}>
                    <div style={{
                      background: '#f0fdf4',
                      border: '2px solid #86efac',
                      borderRadius: '12px',
                      padding: '12px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span style={{ fontSize: '20px' }}>✅</span>
                      <div>
                        <div style={{ fontSize: '24px', fontWeight: '700', color: '#16a34a' }}>
                          {allContainers.filter(c => c.running).length}
                        </div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>Running</div>
                      </div>
                    </div>
                    <div style={{
                      background: '#fef2f2',
                      border: '2px solid #fca5a5',
                      borderRadius: '12px',
                      padding: '12px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span style={{ fontSize: '20px' }}>❌</span>
                      <div>
                        <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc2626' }}>
                          {allContainers.filter(c => !c.running).length}
                        </div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>Stopped</div>
                      </div>
                    </div>
                    <div style={{
                      background: '#eff6ff',
                      border: '2px solid #93c5fd',
                      borderRadius: '12px',
                      padding: '12px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span style={{ fontSize: '20px' }}>📦</span>
                      <div>
                        <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6' }}>
                          {allContainers.length}
                        </div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>Total</div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                    {allContainers.map((container) => (
                      <div
                        key={container.fullName || container.id}
                        style={{
                          background: container.running ? '#f0fdf4' : '#fef2f2',
                          border: '2px solid',
                          borderColor: container.running ? '#86efac' : '#fca5a5',
                          borderRadius: '12px',
                          padding: '16px',
                          transition: 'all 0.2s ease',
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          if (container.subdomain) {
                            handleSelectCustomer(container.subdomain);
                          }
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '12px'
                        }}>
                          <div style={{ fontWeight: '600', fontSize: '16px', color: '#1e293b' }}>
                            {container.name}
                          </div>
                          <div style={{ fontSize: '20px' }}>
                            {container.running ? '✅' : '❌'}
                          </div>
                        </div>

                        {container.subdomain && (
                          <div style={{
                            fontSize: '12px',
                            color: '#3b82f6',
                            fontWeight: '600',
                            marginBottom: '8px',
                            background: '#eff6ff',
                            padding: '4px 8px',
                            borderRadius: '6px',
                            display: 'inline-block'
                          }}>
                            🏢 {container.subdomain}
                          </div>
                        )}

                        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '8px' }}>
                          {container.fullName}
                        </div>

                        <div style={{
                          fontSize: '12px',
                          color: container.running ? '#16a34a' : '#dc2626',
                          fontWeight: '500',
                          marginBottom: '8px'
                        }}>
                          {container.status}
                        </div>

                        {container.ports && (
                          <div style={{
                            fontSize: '11px',
                            color: '#64748b',
                            background: '#f8fafc',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            fontFamily: 'monospace'
                          }}>
                            {container.ports}
                          </div>
                        )}

                        {container.cpu && (
                          <div style={{
                            marginTop: '12px',
                            paddingTop: '12px',
                            borderTop: '1px solid #e2e8f0'
                          }}>
                            <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>
                              💻 CPU: {container.cpu}
                            </div>
                            <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>
                              🧠 RAM: {container.memory}
                            </div>
                            <div style={{ fontSize: '11px', color: '#64748b' }}>
                              📡 Net: {container.network}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        ) : !selectedCustomer ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: '#94a3b8',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>👈</div>
              <div style={{ fontSize: '18px', fontWeight: '500' }}>
                Select a customer stack to view Docker containers
              </div>
              <div style={{ fontSize: '14px', marginTop: '8px' }}>
                Or click "View All Containers" to see everything at once
              </div>
            </div>
          </div>
        ) : loading ? (
          <div style={{
            display: 'flex',
            alignments: 'center',
            justifyContent: 'center',
            height: '100%'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
              <div style={{ fontSize: '16px', color: '#64748b' }}>Loading Docker containers...</div>
            </div>
          </div>
        ) : customerStatus ? (
          <div>
            {/* Customer Header */}
            <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '2px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b', marginBottom: '8px' }}>
                {customerStatus.customerInfo?.companyName || selectedCustomer}
              </h2>
              <a
                href={customerStatus.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#3b82f6',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                🌐 {customerStatus.url} ↗
              </a>
            </div>

            {/* Docker Container Status Section */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '700',
                color: '#1e293b',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                🐳 Docker Containers
                <span style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#10b981',
                  background: '#d1fae5',
                  padding: '4px 12px',
                  borderRadius: '12px'
                }}>
                  {customerStatus.containers?.filter(c => c.running).length || 0} / {customerStatus.containers?.length || 0} Running
                </span>
              </h3>

              {!customerStatus.containers || customerStatus.containers.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '48px 24px',
                  background: '#fef2f2',
                  border: '2px dashed #fca5a5',
                  borderRadius: '12px',
                  color: '#dc2626'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
                  <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                    No containers found
                  </div>
                  <div style={{ fontSize: '14px', color: '#64748b' }}>
                    This customer stack may not be provisioned yet or containers are not running.
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                  {customerStatus.containers.map((container) => (
                    <div
                      key={container.fullName}
                      style={{
                        background: container.running ? '#f0fdf4' : '#fef2f2',
                        border: '2px solid',
                        borderColor: container.running ? '#86efac' : '#fca5a5',
                        borderRadius: '12px',
                        padding: '16px'
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '12px'
                      }}>
                        <div style={{ fontWeight: '600', fontSize: '16px', color: '#1e293b' }}>
                          {container.name}
                        </div>
                        <div style={{ fontSize: '20px' }}>
                          {container.running ? '✅' : '❌'}
                        </div>
                      </div>

                      <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '8px' }}>
                        {container.fullName}
                      </div>

                      <div style={{
                        fontSize: '12px',
                        color: container.running ? '#16a34a' : '#dc2626',
                        fontWeight: '500',
                        marginBottom: '8px'
                      }}>
                        {container.status}
                      </div>

                      {container.ports && (
                        <div style={{
                          fontSize: '11px',
                          color: '#64748b',
                          background: '#f8fafc',
                          padding: '6px 10px',
                          borderRadius: '6px',
                          fontFamily: 'monospace'
                        }}>
                          {container.ports}
                        </div>
                      )}

                      {/* Performance Stats */}
                      {customerStatus.stats?.find(s => s.name === container.name) && (
                        <div style={{
                          marginTop: '12px',
                          paddingTop: '12px',
                          borderTop: '1px solid #e2e8f0'
                        }}>
                          <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>
                            💻 CPU: {customerStatus.stats.find(s => s.name === container.name).cpu}
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>
                            🧠 RAM: {customerStatus.stats.find(s => s.name === container.name).memory}
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>
                            📡 Net: {customerStatus.stats.find(s => s.name === container.name).network}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Customer Info Section */}
            <div style={{
              background: '#f8fafc',
              borderRadius: '12px',
              padding: '20px',
              border: '2px solid #e2e8f0'
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1e293b', marginBottom: '12px' }}>
                📋 Customer Information
              </h3>
              <div style={{ display: 'grid', gap: '8px', fontSize: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Email:</span>
                  <span style={{ fontWeight: '500', color: '#1e293b' }}>
                    {customerStatus.customerInfo?.email}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Plan:</span>
                  <span style={{
                    fontWeight: '600',
                    color: '#3b82f6',
                    textTransform: 'uppercase',
                    fontSize: '13px'
                  }}>
                    {customerStatus.customerInfo?.plan}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Provisioned:</span>
                  <span style={{ fontWeight: '500', color: '#1e293b' }}>
                    {customerStatus.customerInfo?.provisionedAt ?
                      new Date(customerStatus.customerInfo.provisionedAt).toLocaleDateString() :
                      'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: '#ef4444',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
              <div style={{ fontSize: '16px', fontWeight: '500' }}>
                Failed to load customer details
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render provision view
  const renderProvisionView = () => (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      {/* Form Card */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b', marginBottom: '24px' }}>
          Customer Details
        </h2>

        <div style={{
          background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
          padding: '16px',
          borderRadius: '12px',
          marginBottom: '32px',
          border: '1px solid #93c5fd'
        }}>
          <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
            <i className="fas fa-info-circle" style={{ color: '#3b82f6', fontSize: '20px', marginTop: '2px' }} />
            <div>
              <strong style={{ color: '#1e40af', display: 'block', marginBottom: '8px' }}>Automated Provisioning</strong>
              <p style={{ margin: 0, color: '#1e40af', fontSize: '14px', lineHeight: '1.6' }}>
                This will trigger an automated GitHub Actions workflow to create your customer instance
                with subdomain, Docker containers, database setup, and shared user-management wiring.
              </p>
            </div>
          </div>
        </div>

        <div style={{
          background: identityStatus.running ? 'linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)' : 'linear-gradient(135deg, #fef2f2 0%, #fff1f2 100%)',
          padding: '16px',
          borderRadius: '12px',
          marginBottom: '24px',
          border: identityStatus.running ? '1px solid #86efac' : '1px solid #fca5a5'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <div>
              <strong style={{ color: identityStatus.running ? '#166534' : '#991b1b', display: 'block', marginBottom: '6px' }}>
                Shared Identity Precheck
              </strong>
              <div style={{ margin: 0, color: identityStatus.running ? '#166534' : '#991b1b', fontSize: '14px', lineHeight: '1.5' }}>
                {checkingIdentity ? 'Checking shared user-management status...' : identityStatus.running ? `Ready: ${identityStatus.containerName} is running.` : 'Not ready: user-management container is not running.'}
              </div>
              <div style={{ marginTop: '6px', fontSize: '12px', color: '#64748b' }}>
                Expected network: identity-shared
                {identityStatus.networkHint ? ` • Detected: ${identityStatus.networkHint}` : ''}
              </div>
              {identityStatus.error && (
                <div style={{ marginTop: '6px', fontSize: '12px', color: '#b91c1c' }}>
                  Check error: {identityStatus.error}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={checkSharedIdentityStatus}
              disabled={checkingIdentity}
              style={{
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                background: '#fff',
                color: '#0f172a',
                cursor: checkingIdentity ? 'not-allowed' : 'pointer',
                fontWeight: '600',
                fontSize: '13px'
              }}
            >
              {checkingIdentity ? 'Checking...' : 'Recheck'}
            </button>
          </div>
        </div>

        <form onSubmit={handleProvisionCustomer}>
          <div style={{ display: 'grid', gap: '24px' }}>
            {/* Subdomain */}
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151', fontSize: '15px' }}>
                Subdomain <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                value={provisionForm.subdomain}
                onChange={(e) => setProvisionForm({ ...provisionForm, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '') })}
                placeholder="e.g., acmecorp"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <small style={{ color: '#6b7280', fontSize: '13px', marginTop: '6px', display: 'block' }}>
                Will be: {provisionForm.subdomain || 'subdomain'}.synergytechhub.com
              </small>
            </div>

            {/* Company Name */}
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151', fontSize: '15px' }}>
                Company Name <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                value={provisionForm.companyName}
                onChange={(e) => setProvisionForm({ ...provisionForm, companyName: e.target.value })}
                placeholder="e.g., Acme Corporation"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151', fontSize: '15px' }}>
                Email <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="email"
                value={provisionForm.email}
                onChange={(e) => setProvisionForm({ ...provisionForm, email: e.target.value })}
                placeholder="admin@company.com"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {/* Phone */}
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151', fontSize: '15px' }}>
                Phone
              </label>
              <input
                type="tel"
                value={provisionForm.phone}
                onChange={(e) => setProvisionForm({ ...provisionForm, phone: e.target.value })}
                placeholder="+1234567890"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {/* Plan */}
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151', fontSize: '15px' }}>
                Plan <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <select
                value={provisionForm.plan}
                onChange={(e) => setProvisionForm({ ...provisionForm, plan: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  background: '#fff',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              >
                <option value="basic">Basic</option>
                <option value="professional">Professional</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151', fontSize: '15px' }}>
                Admin Password <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="password"
                value={provisionForm.password}
                onChange={(e) => setProvisionForm({ ...provisionForm, password: e.target.value })}
                placeholder="Enter admin password"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  transition: 'all 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={provisioning}
              style={{
                padding: '16px 32px',
                border: 'none',
                borderRadius: '12px',
                background: provisioning ? '#94a3b8' : 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                color: '#fff',
                cursor: provisioning ? 'not-allowed' : 'pointer',
                fontWeight: '700',
                fontSize: '16px',
                boxShadow: provisioning ? 'none' : '0 4px 12px rgba(37,99,235,0.4)',
                transition: 'all 0.2s',
                width: '100%'
              }}
              onMouseEnter={(e) => !provisioning && (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => !provisioning && (e.target.style.transform = 'translateY(0)')}
            >
              {provisioning ? (
                <>
                  <i className="fas fa-spinner fa-spin" style={{ marginRight: '10px' }} />
                  Triggering Workflow...
                </>
              ) : (
                <>
                  <i className="fas fa-rocket" style={{ marginRight: '10px' }} />
                  Provision Customer Instance
                </>
              )}
            </button>
          </div>
        </form>

        {/* Info Box */}
        <div style={{
          marginTop: '24px',
          padding: '16px',
          background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
          borderRadius: '12px',
          border: '2px solid #93c5fd'
        }}>
          <div style={{ fontSize: '14px', color: '#1e40af', lineHeight: '1.6' }}>
            <strong>📦 What happens next:</strong>
            <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
              <li>Automated deployment starts (2-5 minutes)</li>
              <li>Creates dedicated Docker containers</li>
              <li>Configures subdomain with SSL certificate</li>
              <li>Sends welcome email with credentials</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1e40af 100%)',
      padding: '40px 20px'
    }}>
      {/* Header with View Toggle */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        color: '#fff'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>
          {activeView === 'monitoring' ? '📊' : '🚀'}
        </div>
        <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '12px' }}>
          {activeView === 'monitoring' ? 'Deployment Dashboard' : 'Provision New Customer'}
        </h1>
        <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '24px' }}>
          {activeView === 'monitoring' ?
            'Monitor all customer stacks and Docker containers' :
            'Create a new customer instance with automated deployment'}
        </p>

        {/* View Toggle */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveView('monitoring')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: '600',
              background: activeView === 'monitoring' ?
                'rgba(255, 255, 255, 0.95)' :
                'rgba(255, 255, 255, 0.1)',
              color: activeView === 'monitoring' ? '#1e293b' : '#fff',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            📊 Monitor Stacks
          </button>
          <button
            onClick={() => setActiveView('provision')}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: '600',
              background: activeView === 'provision' ?
                'rgba(255, 255, 255, 0.95)' :
                'rgba(255, 255, 255, 0.1)',
              color: activeView === 'provision' ? '#1e293b' : '#fff',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            🚀 Provision New
          </button>
          <button
            onClick={() => setShowPipelines(true)}
            style={{
              padding: '12px 24px',
              fontSize: '15px',
              fontWeight: '600',
              background: 'rgba(99, 102, 241, 0.2)',
              color: '#fff',
              border: '2px solid rgba(99, 102, 241, 0.5)',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            ⚡ Pipelines
          </button>
        </div>
      </div>

      {/* Notification */}
      {notification.message && (
        <div style={{
          maxWidth: '900px',
          margin: '0 auto 24px',
          background: notification.type === 'success' ?
            'linear-gradient(135deg, #10b981 0%, #34d399 100%)' :
            'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
          color: '#fff',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          fontSize: '15px',
          fontWeight: '500',
          animation: 'slideDown 0.3s ease'
        }}>
          {notification.message}
        </div>
      )}

      {/* Render Active View */}
      {activeView === 'monitoring' ? renderMonitoringView() : renderProvisionView()}

      {/* Pipeline Manager Modal */}
      {showPipelines && <PipelineManager onClose={() => setShowPipelines(false)} />}

      {/* Animations */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default DeploymentDashboard;
