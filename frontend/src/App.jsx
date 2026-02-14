import React, { useState, useEffect } from 'react';
import { Upload, Utensils, AlertCircle, CheckCircle } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { predictFood, checkHealth } from './services/api';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    // Check backend health on mount
    checkBackendHealth();
  }, []);

  const checkBackendHealth = async () => {
    try {
      const health = await checkHealth();
      setBackendStatus(health.status === 'healthy' ? 'online' : 'offline');
    } catch (err) {
      setBackendStatus('offline');
    }
  };

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setError(null);
    setPrediction(null);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const result = await predictFood(selectedImage);
      setPrediction(result);
    } catch (err) {
      setError(err.message || 'Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Food Recognition System
                </h1>
                <p className="text-sm text-gray-600">AI-Powered Calorie Estimation</p>
              </div>
            </div>
            
            {/* Backend Status */}
            <div className="flex items-center space-x-2">
              {backendStatus === 'online' ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">Backend Online</span>
                </>
              ) : backendStatus === 'offline' ? (
                <>
                  <AlertCircle className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-red-600 font-medium">Backend Offline</span>
                </>
              ) : (
                <span className="text-sm text-gray-500">Checking...</span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-purple-500" />
                Upload Food Image
              </h2>
              
              <ImageUpload
                onImageSelect={handleImageSelect}
                imagePreview={imagePreview}
              />

              {/* Action Buttons */}
              <div className="mt-6 flex space-x-4">
                <button
                  onClick={handleAnalyze}
                  disabled={!selectedImage || loading || backendStatus !== 'online'}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  {loading ? 'Analyzing...' : 'Analyze Food'}
                </button>
                
                {(selectedImage || prediction) && (
                  <button
                    onClick={handleReset}
                    disabled={loading}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-3">How It Works</h3>
              <ol className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="bg-white/20 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                  <span>Upload a clear photo of your food</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-white/20 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                  <span>Our AI analyzes the image using deep learning</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-white/20 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                  <span>Get instant calorie and nutrition information</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Right Column - Results */}
          <div>
            {loading ? (
              <div className="bg-white rounded-2xl shadow-xl p-12 flex flex-col items-center justify-center">
                <LoadingSpinner />
                <p className="mt-4 text-gray-600">Analyzing your food...</p>
              </div>
            ) : prediction ? (
              <ResultDisplay prediction={prediction} />
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-12 flex flex-col items-center justify-center text-center">
                <div className="bg-gray-100 rounded-full p-6 mb-4">
                  <Utensils className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  No Results Yet
                </h3>
                <p className="text-gray-600">
                  Upload a food image and click "Analyze Food" to get started
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-8 text-center text-gray-600 text-sm">
        <p>Powered by TensorFlow & MobileNetV2 | Food-101 Dataset</p>
        <p className="mt-1">For educational purposes only. Nutritional values are approximate.</p>
      </footer>
    </div>
  );
}

export default App;
