# 🍔 Food Recognition System - Complete Guide

An AI-powered web application for food recognition and calorie estimation using deep learning.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Pretrained Models](#pretrained-models)
- [Installation](#installation)
- [Usage](#usage)
- [Testing](#testing)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- 📸 **Image Upload**: Drag-and-drop or click to upload food images
- 🤖 **AI Prediction**: Deep learning-based food classification
- 🔥 **Calorie Estimation**: Automatic calorie calculation based on portion size
- 📊 **Nutritional Info**: Detailed macronutrient breakdown (protein, carbs, fat, fiber)
- 🎯 **Confidence Scores**: Shows prediction confidence and alternative suggestions
- 🎨 **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- ⚡ **Fast Performance**: Optimized for real-time predictions
- 🔒 **Robust Error Handling**: Comprehensive validation and error messages

## 🛠️ Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **TensorFlow 2.x**: Deep learning framework
- **OpenCV**: Image preprocessing
- **Pillow**: Image handling
- **Pydantic**: Data validation

### Frontend
- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client
- **Lucide React**: Icon library

## 🎓 Pretrained Models

### Recommended Models:

#### 1. **MobileNetV2** (Default - Recommended)
- **Accuracy**: ~93% on Food-101
- **Speed**: Fast inference (~50-100ms)
- **Size**: ~14MB
- **Best for**: Production deployment, web applications
- **How to use**: Already integrated as demo model

#### 2. **EfficientNetB0-B7**
- **Accuracy**: 80-92% depending on variant
- **Speed**: Medium to slow
- **Size**: 20-60MB
- **Best for**: High accuracy requirements

#### 3. **ResNet50/InceptionV3**
- **Accuracy**: 85-90%
- **Speed**: Medium
- **Size**: 90-100MB
- **Best for**: Balanced performance

### Getting Pretrained Models:

**Option 1: Use TensorFlow Hub**
```python
import tensorflow_hub as hub
model = hub.load("https://tfhub.dev/google/imagenet/mobilenet_v2_100_224/classification/5")
```

**Option 2: Fine-tune on Food-101 Dataset**
```bash
# Download Food-101 dataset
wget http://data.vision.ee.ethz.ch/cvl/food-101.tar.gz
tar -xzf food-101.tar.gz
```

**Option 3: Use Demo Model**
- The system automatically creates a MobileNetV2-based demo model
- Pre-trained on ImageNet, adapted for Food-101 classes
- Works out of the box without additional setup

## 📦 Installation

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- 4GB+ RAM
- (Optional) NVIDIA GPU with CUDA for faster training

### Backend Setup

1. **Clone the repository** (or navigate to backend folder):
```bash
cd backend
```

2. **Create virtual environment**:
```bash
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Configure environment** (optional):
```bash
# Edit .env file with your settings
nano .env
```

5. **Start the backend**:
```bash
# Development mode with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Or using Python directly
python -m app.main
```

The API will be available at:
- API: http://localhost:8000
- Swagger Docs: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### Frontend Setup

1. **Navigate to frontend folder**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
# or
yarn install
```

3. **Configure API endpoint** (optional):
```bash
# Edit .env file
nano .env
```

4. **Start development server**:
```bash
npm run dev
# or
yarn dev
```

The frontend will be available at: http://localhost:5173

## 🚀 Usage

### Using the Web Interface

1. **Open your browser** and navigate to `http://localhost:5173`

2. **Upload an image**:
   - Click the upload area or drag and drop a food image
   - Supported formats: JPEG, PNG, BMP
   - Maximum size: 10MB

3. **Analyze the food**:
   - Click the "Analyze Food" button
   - Wait for the AI to process the image (2-5 seconds)

4. **View results**:
   - Food name and confidence score
   - Estimated calories
   - Portion size
   - Nutritional breakdown (protein, carbs, fat, fiber)
   - Alternative predictions

### Using the API Directly

#### Python Example:
```python
import requests

url = "http://localhost:8000/api/predict"
files = {"file": open("pizza.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

#### JavaScript Example:
```javascript
const formData = new FormData();
formData.append('file', imageFile);

fetch('http://localhost:8000/api/predict', {
  method: 'POST',
  body: formData
})
.then(res => res.json())
.then(data => console.log(data));
```

## 🧪 Testing

### Testing with Postman

1. **Install Postman**: Download from https://www.postman.com/downloads/

2. **Create a new request**:
   - Method: `POST`
   - URL: `http://localhost:8000/api/predict`
   
3. **Configure the request**:
   - Go to "Body" tab
   - Select "form-data"
   - Add key: `file` (type: File)
   - Choose a food image

4. **Send the request** and view the response

### Testing with cURL

```bash
# Basic prediction
curl -X POST "http://localhost:8000/api/predict" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@/path/to/your/food_image.jpg"

# Health check
curl http://localhost:8000/health
```

### Expected Response Format

```json
{
  "food_name": "Pizza",
  "confidence": 0.9523,
  "calories": 532.0,
  "portion_size": 200,
  "nutritional_info": {
    "total_calories": 532.0,
    "protein": 22.0,
    "carbohydrates": 66.0,
    "fat": 20.0,
    "fiber": 4.6
  },
  "top_predictions": [
    {"class": "pizza", "confidence": 0.9523},
    {"class": "lasagna", "confidence": 0.0234},
    {"class": "spaghetti_bolognese", "confidence": 0.0156}
  ]
}
```

### Unit Testing

Run backend tests:
```bash
cd backend
pytest tests/
```

## 📚 API Documentation

### Endpoints

#### `GET /`
- **Description**: Root endpoint
- **Response**: API information

#### `GET /health`
- **Description**: Health check
- **Response**:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "version": "1.0.0"
}
```

#### `POST /api/predict`
- **Description**: Predict food from image
- **Request**: Multipart form data with image file
- **Parameters**:
  - `file`: Image file (required)
- **Response**: PredictionResponse object
- **Status Codes**:
  - 200: Success
  - 400: Bad request (invalid image)
  - 500: Server error

### Interactive Documentation

Visit these URLs when the backend is running:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🚢 Deployment

### Docker Deployment

1. **Create Dockerfile** for backend:
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

2. **Build and run**:
```bash
docker build -t food-recognition-api .
docker run -p 8000:8000 food-recognition-api
```

### Cloud Deployment Options

#### Backend:
- **Railway**: Easy deployment with automatic HTTPS
- **Render**: Free tier available
- **AWS EC2**: Full control
- **Google Cloud Run**: Serverless container deployment
- **Heroku**: Simple deployment

#### Frontend:
- **Vercel**: Automatic deployment from GitHub
- **Netlify**: Easy static hosting
- **GitHub Pages**: Free hosting
- **AWS S3 + CloudFront**: Scalable CDN

### Production Configuration

1. **Update CORS origins** in backend `.env`:
```
CORS_ORIGINS=https://your-frontend-domain.com
```

2. **Update API URL** in frontend `.env`:
```
VITE_API_BASE_URL=https://your-backend-domain.com
```

3. **Build frontend** for production:
```bash
npm run build
```

4. **Use production server** for backend:
```bash
gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app
```

## 🔧 Troubleshooting

### Common Issues

#### 1. **CORS Errors**
**Problem**: Frontend can't connect to backend
**Solution**: 
- Check `CORS_ORIGINS` in backend `.env`
- Ensure frontend URL is included
- Restart backend after changes

#### 2. **Model Loading Fails**
**Problem**: "Model not loaded" error
**Solution**:
- System automatically uses demo model if file missing
- Check `MODEL_PATH` in `.env`
- Verify file exists at specified path

#### 3. **Large File Upload Fails**
**Problem**: File upload rejected
**Solution**:
- Check file size (max 10MB by default)
- Update `MAX_UPLOAD_SIZE` in `.env` if needed
- Compress image before uploading

#### 4. **Backend Connection Failed**
**Problem**: "Cannot connect to server"
**Solution**:
- Ensure backend is running on port 8000
- Check `VITE_API_BASE_URL` in frontend `.env`
- Verify no firewall blocking connection

#### 5. **Low Prediction Confidence**
**Problem**: Confidence scores are low
**Solution**:
- Use clearer, well-lit food images
- Ensure food is centered in frame
- Try different angles
- Check if food category is in trained classes

#### 6. **Slow Predictions**
**Problem**: Takes too long to predict
**Solution**:
- Use smaller image size
- Consider model quantization
- Deploy on GPU-enabled server
- Optimize image preprocessing

### Getting Help

- Check the logs for detailed error messages
- Review API documentation at `/docs`
- Ensure all dependencies are installed
- Verify Python and Node.js versions

## 📝 Notes

- **Demo Mode**: The system works without a trained model file by using a pretrained MobileNetV2
- **Accuracy**: Results depend on image quality and whether the food is in the training set
- **Portion Sizes**: Estimates are based on standard serving sizes
- **Nutritional Data**: Values are approximate and should not replace professional dietary advice

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## 📄 License

This project is for educational purposes. Please ensure compliance with applicable licenses for pretrained models and datasets.
