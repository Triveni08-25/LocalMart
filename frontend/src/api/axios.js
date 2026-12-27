
import axios from "axios";

const API = axios.create({
    baseURL: "https://localmart-production-d5b5361a.up.railway.app/api",
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 15000
});

// Attach login token to every request
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("localmart-token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle API responses
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("localmart-token");
        }

        return Promise.reject(error);
    }
);

export default API;

