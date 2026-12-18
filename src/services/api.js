import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://synapse-backend-mvl3.onrender.com').replace(/\/$/, '');


const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export function extractApiErrorMessage(error, fallbackMessage = 'Unable to reach the SYNAPSE server.') {
  if (error?.response?.data?.error?.message) {
    return error.response.data.error.message;
  }
  if (error?.code === 'ECONNABORTED') {
    return 'The request timed out. Please try again.';
  }
  if (error?.request && !error?.response) {
    return `Cannot connect to the SYNAPSE API at ${API_BASE_URL}. Please ensure the backend server is running.`;
  }
  return error?.message || fallbackMessage;
}

export async function checkApiHealth() {
  const { data } = await apiClient.get('/api/health');
  return data;
}

export async function fetchTopics(params = {}) {
  const { data } = await apiClient.get('/api/topics', { params });
  return data;
}

export async function fetchTopicById(id) {
  const { data } = await apiClient.get(`/api/topics/${encodeURIComponent(id)}`);
  return data;
}

export async function fetchQuizQuestions(params = {}) {
  const { data } = await apiClient.get('/api/quiz', { params });
  return data;
}

export async function fetchDiscoverArticles(params = {}) {
  const { data } = await apiClient.get('/api/discover', { params });
  return data;
}

export async function fetchDiscoverArticleById(id) {
  const { data } = await apiClient.get(`/api/discover/${encodeURIComponent(id)}`);
  return data;
}

export async function sendAiChat({ message, level, style, history }) {
  const { data } = await apiClient.post('/api/ai/chat', {
    message,
    level,
    style,
    history
  });
  return data;
}

export async function generateAiQuiz({ category, difficulty, count = 5 }) {
  const { data } = await apiClient.post('/api/ai/generate-quiz', {
    category,
    difficulty,
    count
  });
  return data;
}

export default apiClient;
