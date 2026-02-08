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
  PhoneIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

const Contacts = () => {
  const { user } = useSelector((state) => state.auth);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockContacts = [
      {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phoneNumber: '+1 555-0123',
        mobileNumber: '+1 555-0124',
        title: 'CEO',
        department: 'Executive',
        company: 'Tech Corp',
        status: 'ACTIVE',
        linkedinProfile: 'https://linkedin.com/in/johndoe',
        createdAt: '2024-01-15',
      },
      {
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phoneNumber: '+1 555-0125',
        mobileNumber: '+1 555-0126',
        title: 'Marketing Director',
        department: 'Marketing',
        company: 'Marketing Inc',
        status: 'ACTIVE',
        linkedinProfile: 'https://linkedin.com/in/janesmith',
        createdAt: '2024-01-14',
      },
      {
        id: 3,
        firstName: 'Mike',
        lastName: 'Wilson',
        email: 'mike.wilson@example.com',
        phoneNumber: '+1 555-0127',
        mobileNumber: '+1 555-0128',
        title: 'Sales Manager',
        department: 'Sales',
        company: 'Sales Co',
        status: 'INACTIVE',
        linkedinProfile: 'https://linkedin.com/in/mikewilson',
        createdAt: '2024-01-13',
      },
    ];

    setTimeout(() => {
      setContacts(mockContacts);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: 'badge-success',
      INACTIVE: 'badge-gray',
      LEAD: 'badge-primary',
      CUSTOMER: 'badge-success',
    };
    return colors[status] || 'badge-gray';
  };

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' || contact.status === filterStatus;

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
          <h1 className="text-2xl font-semibold text-gray-900">Contacts</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your customer and prospect contacts
          </p>
        </div>
        <button className="btn btn-primary flex items-center">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add Contact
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
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-4 w-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="LEAD">Lead</option>
              <option value="CUSTOMER">Customer</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-primary-600 font-medium text-lg">
                      {contact.firstName[0]}{contact.lastName[0]}
                    </span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    {contact.firstName} {contact.lastName}
                  </h3>
                  <p className="text-sm text-gray-500">{contact.title}</p>
                  <div className="flex items-center mt-1">
                    <BuildingOfficeIcon className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-sm text-gray-600">{contact.company}</span>
                  </div>
                </div>
              </div>
              <span className={`badge ${getStatusColor(contact.status)}`}>
                {contact.status}
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <EnvelopeIcon className="h-4 w-4 text-gray-400 mr-2" />
                <a href={`mailto:${contact.email}`} className="hover:text-primary-600">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                <a href={`tel:${contact.phoneNumber}`} className="hover:text-primary-600">
                  {contact.phoneNumber}
                </a>
              </div>
              {contact.mobileNumber && (
                <div className="flex items-center text-sm text-gray-600">
                  <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                  <a href={`tel:${contact.mobileNumber}`} className="hover:text-primary-600">
                    {contact.mobileNumber}
                  </a>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  Department: {contact.department}
                </span>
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
      {filteredContacts.length === 0 && (
        <div className="text-center py-12">
          <BuildingOfficeIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No contacts found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by adding your first contact.
          </p>
        </div>
      )}
    </div>
  );
};

export default Contacts;
