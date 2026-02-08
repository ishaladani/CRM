import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  UserGroupIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalContacts: 0,
    totalCompanies: 0,
    totalDeals: 0,
    newLeadsThisMonth: 0,
    dealsWonThisMonth: 0,
    totalRevenue: 0,
    conversionRate: 0,
  });

  const [leadStatusData, setLeadStatusData] = useState([]);
  const [dealStageData, setDealStageData] = useState([]);

  useEffect(() => {
    // Mock data - replace with actual API calls
    setStats({
      totalLeads: 245,
      totalContacts: 189,
      totalCompanies: 67,
      totalDeals: 43,
      newLeadsThisMonth: 28,
      dealsWonThisMonth: 8,
      totalRevenue: 245000,
      conversionRate: 18.5,
    });

    setLeadStatusData([
      { name: 'New', value: 45, color: '#3b82f6' },
      { name: 'Contacted', value: 32, color: '#10b981' },
      { name: 'Qualified', value: 28, color: '#f59e0b' },
      { name: 'Converted', value: 18, color: '#8b5cf6' },
      { name: 'Unqualified', value: 12, color: '#ef4444' },
    ]);

    setDealStageData([
      { stage: 'Prospecting', count: 12, value: 45000 },
      { stage: 'Qualification', count: 8, value: 32000 },
      { stage: 'Proposal', count: 6, value: 78000 },
      { stage: 'Negotiation', count: 4, value: 55000 },
      { stage: 'Closed Won', count: 8, value: 245000 },
      { stage: 'Closed Lost', count: 5, value: 12000 },
    ]);
  }, []);

  const StatCard = ({ title, value, icon: Icon, change, changeType }) => (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Icon className="h-6 w-6 text-gray-400" />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">{value}</div>
                {change && (
                  <div
                    className={`ml-2 flex items-baseline text-sm font-semibold ${
                      changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {changeType === 'increase' ? (
                      <ArrowTrendingUpIcon className="self-center flex-shrink-0 h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowTrendingDownIcon className="self-center flex-shrink-0 h-4 w-4 text-red-500" />
                    )}
                    <span className="ml-1">{change}</span>
                  </div>
                )}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Leads"
          value={stats.totalLeads}
          icon={UserGroupIcon}
          change="+12%"
          changeType="increase"
        />
        <StatCard
          title="Total Contacts"
          value={stats.totalContacts}
          icon={UserGroupIcon}
          change="+8%"
          changeType="increase"
        />
        <StatCard
          title="Total Companies"
          value={stats.totalCompanies}
          icon={BuildingOfficeIcon}
          change="+5%"
          changeType="increase"
        />
        <StatCard
          title="Active Deals"
          value={stats.totalDeals}
          icon={CurrencyDollarIcon}
          change="-3%"
          changeType="decrease"
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="New Leads This Month"
          value={stats.newLeadsThisMonth}
          icon={ArrowTrendingUpIcon}
          change="+15%"
          changeType="increase"
        />
        <StatCard
          title="Deals Won This Month"
          value={stats.dealsWonThisMonth}
          icon={CheckCircleIcon}
          change="+25%"
          changeType="increase"
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          icon={CurrencyDollarIcon}
          change="+18%"
          changeType="increase"
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.conversionRate}%`}
          icon={ArrowTrendingUpIcon}
          change="+2.1%"
          changeType="increase"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Lead Status Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Lead Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leadStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {leadStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Deal Pipeline Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Deal Pipeline</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dealStageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="flow-root">
            <ul className="-mb-8">
              {[1, 2, 3, 4].map((item) => (
                <li key={item}>
                  <div className="relative pb-8">
                    {item !== 4 && (
                      <span
                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center ring-8 ring-white">
                          <UserGroupIcon className="h-4 w-4 text-white" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <p className="text-sm text-gray-500">
                            New lead <span className="font-medium text-gray-900">John Doe</span> was added
                          </p>
                        </div>
                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                          2h ago
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
