# Deployment Guide for Render

This guide walks you through deploying the HTTPS Dashboard to Render with continuous deployment from GitHub.

## Prerequisites

- A GitHub account
- A Render account (sign up for free at https://render.com)
- This repository forked or accessible from your GitHub account

## Step-by-Step Deployment

### 1. Prepare Your Repository

Ensure your repository is public or you've granted Render access to your private repositories.

This repository is already configured with:
- ✅ `package.json` - Node.js project configuration
- ✅ `server.js` - Application server
- ✅ `render.yaml` - Render deployment configuration

### 2. Connect GitHub to Render

1. Go to https://dashboard.render.com
2. Click **"New +"** in the top right
3. Select **"Web Service"**
4. If not already connected, click **"Connect GitHub"** and authorize Render
5. Find and select this repository: `https-dashboard.render.com-`

### 3. Configure Your Web Service

Render should auto-detect the settings from `render.yaml`, but verify:

- **Name**: `https-dashboard` (or your preferred name)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: `Free` (or your preferred plan)

### 4. Deploy

1. Click **"Create Web Service"**
2. Render will:
   - Clone your repository
   - Run `npm install`
   - Start your application with `npm start`
   - Provide you with an HTTPS URL

### 5. Verify Deployment

Once deployed, your dashboard will be available at:
```
https://your-service-name.onrender.com
```

Test the endpoints:
- Main dashboard: `https://your-service-name.onrender.com/`
- Health check: `https://your-service-name.onrender.com/api/health`

## Continuous Deployment

After initial setup, continuous deployment is automatic:

1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```
3. Render automatically detects the push
4. Render rebuilds and redeploys your application
5. Your changes go live (usually within 1-2 minutes)

## Alternative: Using Blueprint (render.yaml)

You can also deploy using the included `render.yaml` blueprint:

1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Blueprint"**
3. Connect this repository
4. Render reads `render.yaml` and creates all services automatically
5. Review and click **"Apply"**

## Environment Variables

The application uses these environment variables (automatically set by Render):

- `PORT` - Server port (set by Render, don't override)
- `NODE_ENV` - Set to `production` in `render.yaml`

To add custom environment variables:
1. Go to your service in Render Dashboard
2. Click **"Environment"** in the left sidebar
3. Add variables as needed

## Free Tier Limitations

Render's free tier includes:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Continuous deployment
- ⚠️ Service spins down after 15 minutes of inactivity
- ⚠️ 750 hours/month of runtime

For always-on services, consider upgrading to a paid plan.

## Troubleshooting

### Build Fails
- Check the build logs in Render Dashboard
- Verify `package.json` is valid
- Ensure all dependencies are listed

### Service Won't Start
- Check the logs in Render Dashboard
- Verify `npm start` works locally
- Check that the PORT environment variable is used

### Connection Issues
- Verify the service is running (green status in Dashboard)
- Check that you're using HTTPS (not HTTP)
- Free tier services spin down - first request may be slow

## Monitoring

Monitor your application:
- **Render Dashboard** - View logs, metrics, and deployment history
- **Health Endpoint** - `GET /api/health` returns service status
- **Logs** - Available in real-time in Render Dashboard

## Updating Your Deployment

To update your application:
1. Make changes locally
2. Test changes: `npm start`
3. Commit: `git commit -m "Description"`
4. Push: `git push origin main`
5. Watch Render Dashboard for automatic deployment

## Support

- Render Documentation: https://render.com/docs
- Render Community: https://community.render.com
- GitHub Issues: Open an issue in this repository

---

**Happy Deploying! 🚀**
