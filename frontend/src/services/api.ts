import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const getMatches = async () => {
  try {
    const response = await api.get('/matches');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch matches');
  }
};

export const getMatchScorecard = async (matchId: string) => {
  try {
    const response = await api.get(`/matches/${matchId}/scorecard`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch scorecard');
  }
};

export const searchMatches = async (query: string) => {
  try {
    const response = await api.get('/matches/search', {
      params: { query }
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to search matches');
  }
};

export default api;