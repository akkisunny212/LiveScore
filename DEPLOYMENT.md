# Deployment Guide

## 🚀 Deployment Options

### Option 1: Local Development (Current Setup)
- Frontend: http://localhost:3000 or http://localhost:3001
- Backend: http://localhost:5000
- Perfect for development and testing

### Option 2: Vercel (Frontend) + Railway/Render (Backend)

#### Frontend Deployment (Vercel):
1. Connect your GitHub repo to Vercel
2. Set build command: `cd frontend && npm run build`
3. Set output directory: `frontend/build`
4. Environment variables: `REACT_APP_API_URL=https://your-backend-url.com/api`

#### Backend Deployment (Railway/Render):
1. Connect GitHub repo
2. Set start command: `cd backend && npm start`
3. Set environment variables:
   - `PORT=5000`
   - `CRICKET_API_URL=https://api.cricapi.com/v1`
   - `CRICKET_API_KEY=your-api-key`

### Option 3: Netlify (Frontend) + Heroku (Backend)

#### Frontend (Netlify):
- Build command: `cd frontend && npm run build`
- Publish directory: `frontend/build`

#### Backend (Heroku):
- Create Procfile: `web: cd backend && npm start`
- Add environment variables in Heroku dashboard

## 📱 Mobile App (Future)
- Use React Native to convert the UI
- Keep the same backend API
- Add push notifications for live updates

## 🔧 Production Optimizations
- Enable API caching
- Add CDN for static assets  
- Implement real cricket API integration
- Add user authentication and favorites
- Set up monitoring and analytics