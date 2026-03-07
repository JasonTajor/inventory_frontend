import axios from 'axios';

// Create a configured instance of Axios
// Ensure you have VITE_API_URL defined in your .env file, or it defaults to localhost
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
    // Optional: add credentials configuration if you use cookies for auth
    // withCredentials: true,
});

// Optionally add interceptors for global logging, error handling, or token injection
apiClient.interceptors.request.use(
    (config) => {
        // Example: Inject Authorization header if token exists
        // const token = localStorage.getItem('token');
        // if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Global error handling strategy
        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default apiClient;
