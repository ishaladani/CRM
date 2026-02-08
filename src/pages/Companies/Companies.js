import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  PhoneIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

const Companies = () => {
  const { user } = useSelector((state) => state.auth);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockCompanies = [
      {
        id: 1,
        name: 'Tech Corp',
        website: 'https://techcorp.com',
        industry: 'Technology',
        description: 'Leading technology solutions provider',
        companySize: '100-500',
        annualRevenue: 50000000,
        phoneNumber: '+1 555-0100',
        address: '123 Tech Street',
        city: 'San Francisco',
        state: 'CA',
        country: 'USA',
        postalCode: '94105',
        leadSource: 'WEBSITE',
        contactCount: 12,
        createdAt: '2024-01-15',
      },
      {
        id: 2,
        name: 'Marketing Inc',
        website: 'https://marketinginc.com',
        industry: 'Marketing',
        description: 'Digital marketing agency',
        companySize: '50-100',
        annualRevenue: 25000000,
        phoneNumber: '+1 555-0101',
        address: '456 Market Ave',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        postalCode: '10001',
        leadSource: 'REFERRAL',
        contactCount: 8,
        createdAt: '2024-01-14',
      },
      {
        id: 3,
        name: 'Sales Co',
        website: 'https://salesco.com',
        industry: 'Sales',
        description: 'Sales consulting and training',
        companySize: '10-50',
        annualRevenue: 10000000,
        phoneNumber: '+1 555-0102',
        address: '789 Sales Blvd',
        city: 'Chicago',
        state: 'IL',
        country: 'USA',
        postalCode: '60601',
        leadSource: 'EMAIL',
        contactCount: 5,
        createdAt: '2024-01-13',
      },
    ];

    setTimeout(() => {
      setCompanies(mockCompanies);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterIndustry === 'all' || company.industry === filterIndustry;

    return matchesSearch && matchesFilter;
  });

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
          <h1 className="text-2xl font-semibold text-gray-900">Companies</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your company accounts and organizations
          </p>
        </div>
        <button className="btn btn-primary flex items-center">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add Company
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-4 w-4 text-gray-400" />
            <select
              value={filterIndustry}
              onChange={(e) => setFilterIndustry(e.target.value)}
              className="input"
            >
              <option value="all">All Industries</option>
              <option value="Technology">Technology</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Finance">Finance</option>
              <option value="Healthcare">Healthcare</option>
            </select>
          </div>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <div key={company.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center">
                    <BuildingOfficeIcon className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{company.name}</h3>
                  <p className="text-sm text-gray-500">{company.industry}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {company.companySize}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-600 line-clamp-2">{company.description}</p>
            </div>

            <div className="mt-4 space-y-2">
              {company.website && (
                <div className="flex items-center text-sm text-gray-600">
                  <GlobeAltIcon className="h-4 w-4 text-gray-400 mr-2" />
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-600 truncate"
                  >
                    {company.website}
                  </a>
                </div>
              )}
              <div className="flex items-center text-sm text-gray-600">
                <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                <a href={`tel:${company.phoneNumber}`} className="hover:text-primary-600">
                  {company.phoneNumber}
                </a>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <EnvelopeIcon className="h-4 w-4 text-gray-400 mr-2" />
                <span className="truncate">
                  {company.city}, {company.state}, {company.country}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-500">
                  <span className="font-medium">{company.contactCount}</span> contacts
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
        ))}
      </div>

      {/* Empty State */}
      {filteredCompanies.length === 0 && (
        <div className="text-center py-12">
          <BuildingOfficeIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No companies found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by adding your first company.
          </p>
        </div>
      )}
    </div>
  );
};

export default Companies;
