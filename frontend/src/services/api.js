import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

export const checkHealth = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/health`);
        return response.data;
    } catch (error) {
        throw new Error('Backend is not responding');
    }
};

export const predictFood = async (imageFile) => {
    try {
        const formData = new FormData();
        formData.append('file', imageFile);

        const response = await api.post('/api/predict', formData);
        return response.data;
    } catch (error) {
        if (error.response) {
            // Server responded with error
            throw new Error(error.response.data.detail || 'Failed to analyze image');
        } else if (error.request) {
            // Request made but no response
            throw new Error('Cannot connect to server. Please ensure the backend is running.');
        } else {
            // Something else happened
            throw new Error('An unexpected error occurred');
        }
    }
};

export default api;
