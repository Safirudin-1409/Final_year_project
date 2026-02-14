# 🚀 Quick Start Guide

Get your Food Recognition System up and running in 5 minutes!

## Prerequisites Checklist
- [ ] Python 3.8+ installed
- [ ] Node.js 16+ installed
- [ ] Terminal/Command Prompt access
- [ ] Internet connection

## Step 1: Backend Setup (2 minutes)

### Windows:
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### macOS/Linux:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

✅ Backend is now running at http://localhost:8000

## Step 2: Frontend Setup (2 minutes)

Open a **NEW** terminal window:

```bash
cd frontend
npm install
npm run dev
```

**Expected Output:**
```
  VITE v5.0.12  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

✅ Frontend is now running at http://localhost:5173

## Step 3: Test the System (1 minute)

1. Open your browser and go to: **http://localhost:5173**

2. You should see the Food Recognition System interface

3. Try uploading a food image:
   - Download a sample image of pizza, burger, or any food
   - Click "Upload Food Image" or drag & drop
   - Click "Analyze Food"
   - Wait 2-5 seconds for results!

## Troubleshooting

### Backend Issues

**Problem: `pip install` fails**
```bash
# Try upgrading pip first
python -m pip install --upgrade pip
pip install -r requirements.txt
```

**Problem: Port 8000 already in use**
```bash
# Use a different port
uvicorn app.main:app --reload --port 8001

# Update frontend/.env:
VITE_API_BASE_URL=http://localhost:8001
```

**Problem: Module not found errors**
```bash
# Make sure you're in the virtual environment
# You should see (venv) in your terminal prompt

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate
```

### Frontend Issues

**Problem: `npm install` fails**
```bash
# Clear npm cache
npm cache clean --force
npm install
```

**Problem: Port 5173 already in use**
```bash
# Vite will automatically use the next available port (5174, 5175, etc.)
# Or specify a port in vite.config.js
```

**Problem: Cannot connect to backend**
```bash
# Check if backend is running
curl http://localhost:8000/health

# If not, restart the backend
```

## Using Docker (Alternative - 1 minute)

If you have Docker installed:

```bash
# Build and start both services
docker-compose up --build

# Access the app at:
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
```

## Testing the API

### Using cURL:
```bash
curl -X POST "http://localhost:8000/api/predict" \
  -F "file=@/path/to/food_image.jpg"
```

### Using Postman:
1. Create POST request to: `http://localhost:8000/api/predict`
2. Body → form-data
3. Key: `file` (type: File)
4. Select a food image
5. Send!

### API Documentation:
Visit: http://localhost:8000/docs

## What's Next?

✅ **System is running!** Now you can:
1. Upload different food images
2. Explore the API documentation
3. Modify the nutrition database
4. Train your own model
5. Customize the UI

## Common Test Images

Try these types of food images for best results:
- ✅ Well-lit, clear photos
- ✅ Food centered in frame
- ✅ Single food items (pizza, burger, salad)
- ✅ Standard camera angles
- ❌ Avoid blurry or dark images
- ❌ Avoid complex mixed dishes

## Getting Sample Images

Free food image sources:
- Unsplash: https://unsplash.com/s/photos/food
- Pexels: https://www.pexels.com/search/food/
- Food-101 Dataset samples

## Support

If you encounter any issues:
1. Check the terminal logs for errors
2. Verify both services are running
3. Review the troubleshooting section
4. Check the full README.md for detailed help

---

**Happy Food Recognition! 🍕🍔🍰**
