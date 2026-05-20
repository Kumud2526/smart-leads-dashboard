import api from './api';
import { User } from '../types';

export const authService = {
  register: async (
    name: string,
    email: string,
    password: string,
    role: 'admin' | 'sales'
  ): Promise<User> => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
      role,
    });
    const user = response.data.data;
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  },

  login: async (email: string, password: string): Promise<User> => {
    const response = await api.post('/auth/login', { email, password });
    const user = response.data.data;
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  },

  logout: (): void => {
    localStorage.removeItem('user');
  },

  getCurrentUser: (): User | null => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};