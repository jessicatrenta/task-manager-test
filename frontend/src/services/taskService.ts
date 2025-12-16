import axios from 'axios';
import { Task, TaskFilters } from '../types/task';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const taskService = {
  async getAllTasks(filters?: TaskFilters): Promise<Task[]> {
    const response = await apiClient.get('/tasks', { params: filters });
    return response.data.data;
  },

  async getTaskById(id: string): Promise<Task> {
    const response = await apiClient.get(`/tasks/${id}`);
    return response.data.data;
  },

  async createTask(taskData: Partial<Task>): Promise<Task> {
    const response = await apiClient.post('/tasks', taskData);
    return response.data.data;
  },

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    const response = await apiClient.put(`/tasks/${id}`, taskData);
    return response.data.data;
  },

  async deleteTask(id: string): Promise<void> {
    await apiClient.delete(`/tasks/${id}`);
  },

  async bulkUpdateTasks(taskIds: string[], updateData: Partial<Task>): Promise<Task[]> {
    const response = await apiClient.post('/tasks/bulk-update', { taskIds, updateData });
    return response.data.data;
  }
};
