import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const register = (userData) => {
  return apiClient.post('/register', userData);
};

export const login = (credentials) => {
  return apiClient.post('/login', credentials);
};

apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getProjects = () => apiClient.get('/projects');
export const createProject = (project) => apiClient.post('/projects', project);
export const updateProject = (id, project) => apiClient.put(`/projects/${id}`, project);
export const deleteProject = (id) => apiClient.delete(`/projects/${id}`);

export const getTasks = (projectId) => apiClient.get(`/projects/${projectId}/tasks`);
export const createTask = (projectId, task) => apiClient.post(`/projects/${projectId}/tasks`, task);
export const updateTask = (id, task) => apiClient.put(`/tasks/${id}`, task);
export const deleteTask = (id) => apiClient.delete(`/tasks/${id}`);

export const getUsers = () => apiClient.get('/users');

export const getDashboardStats = () => apiClient.get('/dashboard');
