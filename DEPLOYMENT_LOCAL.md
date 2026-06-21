# Campus Lost & Found - Local Deployment Guide

## ✅ Pre-Deployment Checklist

- [x] Backend builds successfully
- [x] Frontend dependencies installed
- [x] AI service dependencies OK
- [x] .env file created
- [x] Port availability (3000, 5000, 8080)

## 🚀 Quick Start (3 Services)

### Terminal 1: Backend (Spring Boot on port 8080)
```powershell
cd "c:\Users\nikhi\OneDrive\Documents\Campus Lost and Found\backend"
mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```
✓ Starts on: http://localhost:8080
✓ API endpoints: http://localhost:8080/api
✓ H2 Console: http://localhost:8080/h2-console

### Terminal 2: Frontend (React on port 3000)
```powershell
cd "c:\Users\nikhi\OneDrive\Documents\Campus Lost and Found\campus-frontend"
npm start
```
✓ Starts on: http://localhost:3000

### Terminal 3: AI Service (Flask on port 5000)
```powershell
cd "c:\Users\nikhi\OneDrive\Documents\Campus Lost and Found\ai_service"
python main.py
```
✓ Starts on: http://localhost:5000

## 📊 Service Verification

Once all three services are running:

### 1. Backend Health Check
```
curl http://localhost:8080/api/health
```

### 2. Frontend Access
```
Open http://localhost:3000 in browser
```

### 3. AI Service Check
```
curl http://localhost:5000/health
```

## 🧪 Test the Application

1. **Register a new account**: http://localhost:3000/register
   - Email format: `name@mlrit.ac.in`

2. **Login**: http://localhost:3000/login
   - Use your registered credentials

3. **Post an item**: http://localhost:3000/post-item
   - Create a lost or found item

4. **View matches**: http://localhost:3000/matches
   - AI service will find matches

## 🛑 Stopping Services

In each terminal, press `Ctrl+C` to stop the service.

## 🔧 Troubleshooting

### Backend won't start
- Ensure dev profile is used: `-Dspring-boot.run.profiles=dev`
- Check port 8080 is available: `netstat -ano | findstr :8080`

### Frontend won't start
- Clear npm cache: `npm cache clean --force`
- Reinstall dependencies: `npm install`

### AI Service won't start
- Check Python 3.8+: `python --version`
- Install dependencies: `pip install -r requirements.txt`

### CORS Issues
- Frontend and backend must be on different ports (3000 vs 8080)
- CORS is configured in .env

## 📝 Notes

- Backend uses H2 in-memory database (dev profile)
- Data persists only during the session
- For production with MySQL, update .env and remove dev profile
- AI service needs sentence-transformers model download (~350MB)

## ✨ Ready to Deploy!

All services are ready. Use the commands above in 3 separate terminals to start your application.
