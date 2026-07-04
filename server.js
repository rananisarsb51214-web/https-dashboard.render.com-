const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>HTTPS Dashboard</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          max-width: 600px;
          width: 100%;
        }
        h1 {
          color: #333;
          margin-bottom: 20px;
          text-align: center;
        }
        .badge {
          display: inline-block;
          background: #10b981;
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .info-section {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 10px;
          margin-bottom: 20px;
        }
        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #e0e0e0;
        }
        .info-item:last-child {
          border-bottom: none;
        }
        .info-label {
          font-weight: 600;
          color: #555;
        }
        .info-value {
          color: #667eea;
          font-weight: 500;
        }
        .footer {
          text-align: center;
          color: #999;
          font-size: 14px;
          margin-top: 20px;
        }
        .status-indicator {
          width: 12px;
          height: 12px;
          background: #10b981;
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🔒 HTTPS Dashboard</h1>
        <div style="text-align: center;">
          <span class="badge">
            <span class="status-indicator"></span>
            Deployed on Render
          </span>
        </div>
        <div class="info-section">
          <div class="info-item">
            <span class="info-label">Status:</span>
            <span class="info-value">✓ Active</span>
          </div>
          <div class="info-item">
            <span class="info-label">Protocol:</span>
            <span class="info-value">HTTPS</span>
          </div>
          <div class="info-item">
            <span class="info-label">Platform:</span>
            <span class="info-value">Render</span>
          </div>
          <div class="info-item">
            <span class="info-label">Deployment:</span>
            <span class="info-value">Continuous (GitHub)</span>
          </div>
          <div class="info-item">
            <span class="info-label">Node Version:</span>
            <span class="info-value">${process.version}</span>
          </div>
        </div>
        <div class="footer">
          Deployed with continuous deployment from GitHub to Render
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    nodeVersion: process.version
  });
});

app.listen(PORT, () => {
  console.log(`🚀 HTTPS Dashboard running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
});
