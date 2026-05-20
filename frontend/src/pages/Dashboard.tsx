import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLeads } from '../hooks/useLeads';
import LeadsTable from '../components/leads/LeadsTable';
import LeadFilters from '../components/leads/LeadFilters';
import LeadModal from '../components/leads/LeadModal';
import Pagination from '../components/ui/Pagination';
import { Lead } from '../types';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const {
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
  } = useLeads();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      await deleteLead(id);
    }
  };

  const handleModalSubmit = async (data: {
    name: string;
    email: string;
    status: string;
    source: string;
  }) => {
    if (selectedLead) {
      await updateLead(selectedLead._id, data);
    } else {
      await createLead(data);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedLead(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-blue-600">
                Smart Leads
              </span>
              <span className="text-gray-400">|</span>
              <span className="text-sm text-gray-500">Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={logout}
                className="text-sm text-red-500 hover:text-red-700 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Leads</h1>
            <p className="text-gray-500 text-sm mt-1">
              Total {pagination.total} leads found
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={exportCSV}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-50 transition font-medium"
            >
              Export CSV
            </button>
            <button
              onClick={() => {
                setSelectedLead(null);
                setIsModalOpen(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition font-medium"
            >
              + Add Lead
            </button>
          </div>
        </div>

        {/* Filters */}
        <LeadFilters filters={filters} onFilterChange={updateFilters} />

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Table */}
        <LeadsTable
          leads={leads}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isAdmin={user?.role === 'admin'}
        />

        {/* Pagination */}
        <Pagination pagination={pagination} onPageChange={changePage} />
      </div>

      {/* Modal */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        lead={selectedLead}
      />
    </div>
  );
};

export default Dashboard;