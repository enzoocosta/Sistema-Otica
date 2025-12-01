import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000', // URL do seu backend Flask
});

// Adiciona o token a todas as requisições se estiver disponível
const token = localStorage.getItem('token');
if (token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default api;