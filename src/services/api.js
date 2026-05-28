import axios from 'axios';

const BASE_URL = 'https://akabab.github.io/superhero-api/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for centralized error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const getAllHeroes = async () => {
  const response = await apiClient.get('/all.json');
  return response.data;
};

export const getHeroById = async (id) => {
  const response = await apiClient.get(`/id/${id}.json`);
  return response.data;
};

export default apiClient;
