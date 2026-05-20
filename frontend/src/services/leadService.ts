import api from './api';
import { Lead, ApiResponse, LeadFilters } from '../types';

export const leadService = {
  getLeads: async (filters: LeadFilters = {}): Promise<ApiResponse<Lead[]>> => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.source) params.append('source', filters.source);
    if (filters.search) params.append('search', filters.search);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.page) params.append('page', filters.page.toString());
    params.append('limit', '10');

    const response = await api.get(`/leads?${params.toString()}`);
    return response.data;
  },

  getLead: async (id: string): Promise<Lead> => {
    const response = await api.get(`/leads/${id}`);
    return response.data.data;
  },

  createLead: async (data: {
    name: string;
    email: string;
    status: string;
    source: string;
  }): Promise<Lead> => {
    const response = await api.post('/leads', data);
    return response.data.data;
  },

  updateLead: async (
    id: string,
    data: Partial<{
      name: string;
      email: string;
      status: string;
      source: string;
    }>
  ): Promise<Lead> => {
    const response = await api.put(`/leads/${id}`, data);
    return response.data.data;
  },

  deleteLead: async (id: string): Promise<void> => {
    await api.delete(`/leads/${id}`);
  },

  exportCSV: async (): Promise<void> => {
    const response = await api.get('/leads/export/csv', {
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'leads.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};