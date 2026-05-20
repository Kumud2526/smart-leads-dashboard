import { useState, useEffect, useCallback } from 'react';
import { Lead, PaginationData, LeadFilters } from '../types';
import { leadService } from '../services/leadService';

export const useLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    pages: 1,
    limit: 10,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<LeadFilters>({
    page: 1,
    sort: 'latest',
  });

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await leadService.getLeads(filters);
      setLeads(response.data || []);
      if (response.pagination) {
        setPagination(response.pagination);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const updateFilters = (newFilters: Partial<LeadFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const changePage = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const createLead = async (data: {
    name: string;
    email: string;
    status: string;
    source: string;
  }) => {
    await leadService.createLead(data);
    fetchLeads();
  };

  const updateLead = async (
    id: string,
    data: Partial<{
      name: string;
      email: string;
      status: string;
      source: string;
    }>
  ) => {
    await leadService.updateLead(id, data);
    fetchLeads();
  };

  const deleteLead = async (id: string) => {
    await leadService.deleteLead(id);
    fetchLeads();
  };

  const exportCSV = async () => {
    await leadService.exportCSV();
  };

  return {
    leads,
    pagination,
    loading,
    error,
    filters,
    updateFilters,
    changePage,
    createLead,
    updateLead,
    deleteLead,
    exportCSV,
    refetch: fetchLeads,
  };
};