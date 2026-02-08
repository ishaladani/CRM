import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  UserIcon,
} from '@heroicons/react/24/outline';

const Deals = () => {
  const { user } = useSelector((state) => state.auth);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'board'

  const dealStages = [
    'PROSPECTING',
    'QUALIFICATION',
    'NEED_ANALYSIS',
    'VALUE_PROPOSITION',
    'PROPOSAL',
    'NEGOTIATION',
    'CLOSED_WON',
    'CLOSED_LOST',
  ];

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockDeals = [
      {
        id: 1,
        name: 'Enterprise Software Deal',
        value: 150000,
        stage: 'PROPOSAL',
        probability: 75,
        contact: 'John Doe',
        company: 'Tech Corp',
        assignedTo: 'Jane Smith',
        expectedCloseDate: '2024-02-15',
        description: 'Large enterprise software implementation',
        nextSteps: 'Follow up on proposal feedback',
        createdAt: '2024-01-15',
      },
      {
        id: 2,
        name: 'Marketing Campaign',
        value: 75000,
        stage: 'NEGOTIATION',
        probability: 90,
        contact: 'Jane Smith',
        company: 'Marketing Inc',
        assignedTo: 'Bob Johnson',
        expectedCloseDate: '2024-02-01',
        description: 'Digital marketing campaign for Q2',
        nextSteps: 'Finalize contract terms',
        createdAt: '2024-01-14',
      },
      {
        id: 3,
        name: 'Sales Training',
        value: 25000,
        stage: 'QUALIFICATION',
        probability: 25,
        contact: 'Mike Wilson',
        company: 'Sales Co',
        assignedTo: 'Alice Brown',
        expectedCloseDate: '2024-03-01',
        description: 'Sales team training program',
        nextSteps: 'Schedule discovery call',
        createdAt: '2024-01-13',
      },
    ];

    setTimeout(() => {
      setDeals(mockDeals);
      setLoading(false);
    }, 1000);
  }, []);

  const getStageColor = (stage) => {
    const colors = {
      PROSPECTING: 'bg-gray-100 text-gray-800',
      QUALIFICATION: 'bg-blue-100 text-blue-800',
      NEED_ANALYSIS: 'bg-yellow-100 text-yellow-800',
      VALUE_PROPOSITION: 'bg-purple-100 text-purple-800',
      PROPOSAL: 'bg-indigo-100 text-indigo-800',
      NEGOTIATION: 'bg-orange-100 text-orange-800',
      CLOSED_WON: 'bg-green-100 text-green-800',
      CLOSED_LOST: 'bg-red-100 text-red-800',
    };
    return colors[stage] || 'bg-gray-100 text-gray-800';
  };

  const getProbabilityColor = (probability) => {
    if (probability >= 75) return 'text-green-600';
    if (probability >= 50) return 'text-yellow-600';
    if (probability >= 25) return 'text-orange-600';
    return 'text-red-600';
  };

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch =
      deal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStage === 'all' || deal.stage === filterStage;

    return matchesSearch && matchesFilter;
  });

  const dealsByStage = dealStages.reduce((acc, stage) => {
    acc[stage] = filteredDeals.filter(deal => deal.stage === stage);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Deals</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your sales pipeline and track deals
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-white rounded-lg shadow p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-700' : 'text-gray-500'}`}
            >
              List
            </button>
            <button
              onClick={() => setViewMode('board')}
              className={`px-3 py-1 rounded ${viewMode === 'board' ? 'bg-primary-100 text-primary-700' : 'text-gray-500'}`}
            >
              Board
            </button>
          </div>
          <button className="btn btn-primary flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Deal
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search deals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-4 w-4 text-gray-400" />
            <select
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="input"
            >
              <option value="all">All Stages</option>
              {dealStages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Deals View */}
      {viewMode === 'list' ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {filteredDeals.map((deal) => (
              <li key={deal.id}>
                <div className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <CurrencyDollarIcon className="h-5 w-5 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <p className="text-sm font-medium text-gray-900">{deal.name}</p>
                          <span className={`ml-2 px-2 py-1 text-xs rounded ${getStageColor(deal.stage)}`}>
                            {deal.stage.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {deal.contact} at {deal.company}
                        </p>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <span className="font-medium">${deal.value.toLocaleString()}</span>
                          <span className="mx-2">•</span>
                          <span className={getProbabilityColor(deal.probability)}>
                            {deal.probability}% probability
                          </span>
                          <span className="mx-2">•</span>
                          <span>{deal.assignedTo}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Expected Close</p>
                        <p className="text-sm font-medium text-gray-900">{deal.expectedCloseDate}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button className="p-1 text-gray-400 hover:text-primary-600">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-primary-600">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-danger-600">
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="min-w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dealStages.map((stage) => (
                <div key={stage} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-900">
                      {stage.replace('_', ' ')}
                    </h3>
                    <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                      {dealsByStage[stage]?.length || 0}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {dealsByStage[stage]?.map((deal) => (
                      <div key={deal.id} className="bg-white p-3 rounded-lg shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-gray-900 truncate">
                            {deal.name}
                          </h4>
                          <span className="text-lg font-bold text-primary-600">
                            ${deal.value.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          {deal.contact} • {deal.company}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-xs text-gray-500">
                            <UserIcon className="h-3 w-3 mr-1" />
                            {deal.assignedTo}
                          </div>
                          <div className="flex items-center text-xs text-gray-500">
                            <CalendarIcon className="h-3 w-3 mr-1" />
                            {deal.expectedCloseDate}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredDeals.length === 0 && (
        <div className="text-center py-12">
          <CurrencyDollarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No deals found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by adding your first deal.
          </p>
        </div>
      )}
    </div>
  );
};

export default Deals;
