const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

app.use(cors());
app.use(express.json());

// Simple routes for demo
app.get('/', (req, res) => {
  res.json({
    message: 'Pet Store API Automation Dashboard',
    status: 'running',
    endpoints: {
      swagger: '/api/swagger',
      coverage: '/api/coverage',
      automation: '/api/automation'
    },
    timestamp: new Date().toISOString()
  });
});

// Mock coverage endpoint
app.get('/api/coverage/all', (req, res) => {
  res.json({
    summary: {
      total: 10,
      automated: 7,
      notAutomated: 3,
      coveragePercentage: 70
    },
    coverage: [
      { method: 'POST', path: '/pet', automated: true, status: 'passing' },
      { method: 'PUT', path: '/pet', automated: true, status: 'passing' },
      { method: 'GET', path: '/pet/findByStatus', automated: true, status: 'passing' },
      { method: 'GET', path: '/pet/findByTags', automated: false, status: 'not-automated' },
      { method: 'GET', path: '/pet/{petId}', automated: true, status: 'passing' },
      { method: 'POST', path: '/pet/{petId}', automated: false, status: 'not-automated' },
      { method: 'DELETE', path: '/pet/{petId}', automated: true, status: 'passing' },
      { method: 'POST', path: '/pet/{petId}/uploadImage', automated: false, status: 'not-automated' },
      { method: 'GET', path: '/store/inventory', automated: true, status: 'passing' },
      { method: 'POST', path: '/store/order', automated: true, status: 'passing' }
    ]
  });
});

app.get('/api/coverage/not-automated', (req, res) => {
  res.json({
    endpoints: [
      { method: 'GET', path: '/pet/findByTags', operationId: 'findPetsByTags', summary: 'Finds Pets by tags' },
      { method: 'POST', path: '/pet/{petId}', operationId: 'updatePetWithForm', summary: 'Updates a pet in the store with form data' },
      { method: 'POST', path: '/pet/{petId}/uploadImage', operationId: 'uploadFile', summary: 'uploads an image' }
    ],
    count: 3,
    summary: 'Found 3 endpoints that need automation'
  });
});

app.listen(PORT, () => {
  console.log(`🌟 Pet Store API Automation Dashboard running on http://localhost:${PORT}`);
});
