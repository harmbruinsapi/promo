#!/usr/bin/env node

/**
 * SynergyTechHub Provisioning API Service
 * 
 * This lightweight API service runs on the self-hosted runner to provide
 * real-time status information about customer deployments and Docker containers.
 * 
 * Architecture Overview:
 * - Each customer stack has isolated containers: subdomain-frontend, subdomain-backend, subdomain-db
 * - Each stack runs on its own Docker network for isolation
 * - Customer stacks can be scaled (multiple instances)
 * - System containers (promotion, development) run separately
 * 
 * It reads the customer registry and queries Docker to provide:
 * - Customer list
 * - Individual customer status with containers
 * - All containers across all customers (multi-tenant aware)
 * 
 * Deploy this on your self-hosted runner:
 *   node provisioning-api-service.js
 * 
 * Or use PM2 for production:
 *   pm2 start provisioning-api-service.js --name "provisioning-api"
 */

const express = require('express');
const { exec } = require('child_process');
const { promisify } = require('util');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const execAsync = promisify(exec);
const app = express();
const PORT = process.env.PORT || 3500;

// Configuration
const REGISTRY_PATH = process.env.REGISTRY_PATH || '/opt/synergy-customers/registry.json';
const CUSTOMER_BASE_PATH = process.env.CUSTOMER_BASE_PATH || '/opt/synergy-customers';

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'SynergyTechHub Provisioning API',
    timestamp: new Date().toISOString()
  });
});

/**
 * Read customer registry from disk
 */
async function getCustomerRegistry() {
  try {
    const data = await fs.readFile(REGISTRY_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading registry from ${REGISTRY_PATH}:`, error.message);
    return { customers: [] };
  }
}

/**
 * Get Docker containers for a specific customer
 * Each customer stack has its own network with frontend and backend containers
 */
async function getCustomerContainers(subdomain) {
  try {
    // List all containers with the customer subdomain prefix
    // Format: subdomain-frontend, subdomain-backend, subdomain-db, etc.
    const { stdout } = await execAsync(
      `docker ps -a --filter "name=${subdomain}" --format "{{.Names}}|{{.Status}}|{{.Ports}}|{{.Networks}}"`
    );

    if (!stdout.trim()) {
      return [];
    }

    const containers = stdout.trim().split('\n')
      .filter(line => {
        const containerName = line.split('|')[0];
        // Match containers that start with subdomain followed by - or _
        // Examples: acme-frontend, acme_backend, acme-db-1
        return containerName.startsWith(subdomain + '-') || 
               containerName.startsWith(subdomain + '_');
      })
      .map(line => {
        const [fullName, status, ports, network] = line.split('|');
        
        // Extract service name (frontend, backend, db, etc.)
        let name = fullName;
        if (fullName.startsWith(subdomain + '-')) {
          name = fullName.substring(subdomain.length + 1);
        } else if (fullName.startsWith(subdomain + '_')) {
          name = fullName.substring(subdomain.length + 1);
        }
        
        // Clean up name (remove suffixes like -1, _1)
        name = name.replace(/[-_]\d+$/, '');
        
        const running = status.toLowerCase().includes('up');

        return {
          name,
          fullName,
          running,
          status,
          ports: ports || 'none',
          network: network || 'none',
          subdomain
        };
      });

    return containers;
  } catch (error) {
    console.error(`Error getting containers for ${subdomain}:`, error.message);
    return [];
  }
}

/**
 * Get Docker stats for containers (CPU, Memory, Network)
 */
async function getContainerStats(containerNames) {
  if (!containerNames || containerNames.length === 0) {
    return [];
  }

  try {
    const namesArg = containerNames.join(' ');
    const { stdout } = await execAsync(
      `docker stats --no-stream --format "{{.Name}}|{{.CPUPerc}}|{{.MemUsage}}|{{.NetIO}}" ${namesArg}`
    );

    if (!stdout.trim()) {
      return [];
    }

    const stats = stdout.trim().split('\n').map(line => {
      const [name, cpu, memory, network] = line.split('|');
      return {
        name: name.split('-').pop(), // Get short name (e.g., 'frontend' from 'acme-frontend')
        cpu,
        memory,
        network
      };
    });

    return stats;
  } catch (error) {
    console.error('Error getting container stats:', error.message);
    return [];
  }
}

/**
 * Get all Docker containers across all customers
 * Handles multi-tenant architecture where each customer stack has isolated containers
 */
async function getAllContainers() {
  try {
    const registry = await getCustomerRegistry();
    const allContainers = [];

    // Get containers for each customer stack
    for (const customer of registry.customers || []) {
      const containers = await getCustomerContainers(customer.subdomain);
      
      // Enrich with customer info
      containers.forEach(container => {
        allContainers.push({
          ...container,
          companyName: customer.companyName,
          plan: customer.plan
        });
      });
    }

    // Also include the main promotion frontend containers (promotion and development)
    // These don't belong to any customer but are part of the system
    try {
      const { stdout } = await execAsync(
        `docker ps -a --filter "name=promotion" --filter "name=development" --format "{{.Names}}|{{.Status}}|{{.Ports}}|{{.Networks}}"`
      );
      
      if (stdout.trim()) {
        stdout.trim().split('\n').forEach(line => {
          const [fullName, status, ports, network] = line.split('|');
          const running = status.toLowerCase().includes('up');
          
          allContainers.push({
            name: fullName,
            fullName,
            running,
            status,
            ports: ports || 'none',
            network: network || 'none',
            subdomain: 'system',
            companyName: 'SynergyTechHub System',
            plan: 'internal'
          });
        });
      }
    } catch (sysError) {
      console.log('No system containers found or error fetching them');
    }

    // Get stats for all running containers (batch operation for efficiency)
    const runningContainers = allContainers.filter(c => c.running);
    if (runningContainers.length > 0) {
      const stats = await getContainerStats(runningContainers.map(c => c.fullName));
      
      // Merge stats into container data
      allContainers.forEach(container => {
        const stat = stats.find(s => container.fullName.includes(s.name) || s.name.includes(container.name));
        if (stat) {
          container.cpu = stat.cpu;
          container.memory = stat.memory;
          container.network = stat.network;
        }
      });
    }

    return allContainers;
  } catch (error) {
    console.error('Error getting all containers:', error.message);
    return [];
  }
}

// ========================================================================
// API ENDPOINTS
// ========================================================================

/**
 * GET /api/customers
 * Returns list of all provisioned customers
 */
app.get('/api/customers', async (req, res) => {
  try {
    const registry = await getCustomerRegistry();
    res.json({
      customers: registry.customers || [],
      total: registry.customers?.length || 0
    });
  } catch (error) {
    console.error('Error in /api/customers:', error);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

/**
 * GET /api/customers/:subdomain/status
 * Returns detailed status for a specific customer including Docker containers
 */
app.get('/api/customers/:subdomain/status', async (req, res) => {
  try {
    const { subdomain } = req.params;
    const registry = await getCustomerRegistry();
    
    // Find customer in registry
    const customer = registry.customers?.find(c => c.subdomain === subdomain);
    
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Get Docker containers for this customer
    const containers = await getCustomerContainers(subdomain);
    
    // Get stats for running containers
    let stats = [];
    const runningContainers = containers.filter(c => c.running);
    if (runningContainers.length > 0) {
      stats = await getContainerStats(runningContainers.map(c => c.fullName));
    }

    res.json({
      subdomain: customer.subdomain,
      url: `https://${subdomain}.synergytechhub.com`,
      customerInfo: {
        companyName: customer.companyName,
        email: customer.email,
        plan: customer.plan,
        provisionedAt: customer.provisionedAt || customer.createdAt
      },
      containers,
      stats,
      summary: {
        totalContainers: containers.length,
        runningContainers: containers.filter(c => c.running).length,
        stoppedContainers: containers.filter(c => !c.running).length
      }
    });
  } catch (error) {
    console.error(`Error in /api/customers/${req.params.subdomain}/status:`, error);
    res.status(500).json({ error: 'Failed to fetch customer status' });
  }
});

/**
 * GET /api/containers/all
 * Returns all Docker containers across all customers
 */
app.get('/api/containers/all', async (req, res) => {
  try {
    const containers = await getAllContainers();
    
    res.json({
      containers,
      summary: {
        totalContainers: containers.length,
        runningContainers: containers.filter(c => c.running).length,
        stoppedContainers: containers.filter(c => !c.running).length,
        uniqueCustomers: [...new Set(containers.map(c => c.subdomain))].length
      }
    });
  } catch (error) {
    console.error('Error in /api/containers/all:', error);
    res.status(500).json({ error: 'Failed to fetch all containers' });
  }
});

/**
 * GET /api/audit-logs
 * Returns audit log entries (placeholder - implement based on your logging system)
 */
app.get('/api/audit-logs', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    
    // TODO: Implement actual log reading from your system
    // This is a placeholder that returns empty logs
    res.json({
      logs: [],
      total: 0,
      message: 'Audit logging not yet implemented'
    });
  } catch (error) {
    console.error('Error in /api/audit-logs:', error);
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

// ========================================================================
// SERVER STARTUP
// ========================================================================

app.listen(PORT, '0.0.0.0', () => {
  console.log('========================================');
  console.log('SynergyTechHub Provisioning API Service');
  console.log('========================================');
  console.log(`✅ Server running on http://0.0.0.0:${PORT}`);
  console.log(`📁 Registry path: ${REGISTRY_PATH}`);
  console.log(`📦 Customer base: ${CUSTOMER_BASE_PATH}`);
  console.log('');
  console.log('Available endpoints:');
  console.log(`  GET  /health`);
  console.log(`  GET  /api/customers`);
  console.log(`  GET  /api/customers/:subdomain/status`);
  console.log(`  GET  /api/containers/all`);
  console.log(`  GET  /api/audit-logs`);
  console.log('========================================');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  process.exit(0);
});
