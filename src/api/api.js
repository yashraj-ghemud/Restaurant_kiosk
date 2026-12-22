import axios from 'axios';
import demoAdapter from './demo';

// With VITE_API_URL set, orders go to that server. Without it the built-in demo store is used.
const baseURL = import.meta.env.VITE_API_URL;
const api = axios.create(baseURL ? { baseURL, timeout: 10000 } : { adapter: demoAdapter });

export default api;
