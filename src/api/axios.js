import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/_b_a_c_k_e_n_d/Library_management/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
