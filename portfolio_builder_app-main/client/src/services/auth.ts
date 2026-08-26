import api from './api';
import { User } from '../types';

export const authService = {
  async login(email: string, password: string, role: string): Promise<{ user: User; token: string }> {
    const response = await api.post('/auth/login', { email, password, role });
    const { token, ...userData } = response.data;
    return {
      user: {
        ...userData,
        id: userData._id
      },
      token
    };
  },

  async register(name: string, email: string, password: string, role: string): Promise<{ user: User; token: string }> {
    const response = await api.post('/auth/register', { name, email, password, role });
    const { token, ...userData } = response.data;
    return {
      user: {
        ...userData,
        id: userData._id
      },
      token
    };
  },

  async getProfile(): Promise<User> {
    const response = await api.get('/auth/profile');
    return {
      ...response.data,
      id: response.data._id
    };
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await api.put('/auth/profile', data);
    return {
      ...response.data,
      id: response.data._id
    };
  },

  async forgotPassword(email: string): Promise<{ message: string; resetUrl?: string }> {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(token: string, password: string): Promise<{ message: string }> {
    const response = await api.post(`/auth/reset-password/${token}`, { password });
    return response.data;
  },
};