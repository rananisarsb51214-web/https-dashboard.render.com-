# HTTPS Dashboard

A simple, elegant HTTPS dashboard tool deployed on [Render](https://render.com) with continuous deployment from GitHub.

## 🚀 Features

- ✅ Modern, responsive web dashboard
- ✅ HTTPS-enabled deployment
- ✅ Continuous deployment from GitHub to Render
- ✅ Health check API endpoint
- ✅ Real-time status monitoring

## 📋 Prerequisites

- Node.js >= 14.0.0
- npm or yarn
- A Render account (free tier available)
- GitHub account

## 🛠️ Local Development

1. Clone the repository:
```bash
git clone https://github.com/rananisarsb51214-web/https-dashboard.render.com-.git
cd https-dashboard.render.com-
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## 🌐 Deployment on Render

### Option 1: Automatic Deployment (Recommended)

This repository is configured for automatic continuous deployment from GitHub to Render.

1. **Fork or use this repository**
2. **Connect to Render:**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub account if not already connected
   - Select this repository
   - Render will automatically detect the `render.yaml` configuration

3. **Deploy:**
   - Click "Create Web Service"
   - Render will automatically build and deploy your application
   - You'll get an HTTPS URL like: `https://your-app-name.onrender.com`

### Option 2: Using render.yaml (Infrastructure as Code)

The repository includes a `render.yaml` file that defines the deployment configuration:

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Blueprint"
3. Connect this repository
4. Render will use the `render.yaml` to set up your service

### Continuous Deployment

Once connected, every push to the main branch will automatically:
- Trigger a new build on Render
- Run `npm install` to install dependencies
- Start the server with `npm start`
- Deploy the new version with zero downtime

## 📡 API Endpoints

- `GET /` - Dashboard homepage
- `GET /api/health` - Health check endpoint

Example health check response:
```json
{
  "status": "healthy",
  "timestamp": "2025-11-15T19:00:00.000Z",
  "uptime": 123.456,
  "nodeVersion": "v14.x.x"
}
```

## 🔧 Configuration

The application uses the following environment variables:

- `PORT` - Server port (default: 3000, automatically set by Render)
- `NODE_ENV` - Environment mode (set to 'production' on Render)

## 📁 Project Structure

```
https-dashboard.render.com-/
├── server.js          # Main application server
├── package.json       # Node.js dependencies and scripts
├── render.yaml        # Render deployment configuration
├── .gitignore        # Git ignore rules
├── LICENSE           # Apache 2.0 License
└── README.md         # This file
```

## 🔐 Public Access

This repository is configured for public access, allowing anyone to:
- View the source code
- Fork the repository
- Deploy their own instance on Render
- Contribute via pull requests

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Deployed on [Render](https://render.com)
- Continuous deployment via GitHub integration
- Built with Express.js and Node.js

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Contact: rananisarsb51214@gmail.com

---

**Status:** 🟢 Active | **Platform:** Render | **Deployment:** Continuous from GitHub
