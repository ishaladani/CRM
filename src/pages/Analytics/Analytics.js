import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts';

const Analytics = () => {
  const { user } = useSelector((state) => state.auth);
  const [timeRange, setTimeRange] = useState('month');
  const [data, setData] = useState({
    salesData: [],
    leadConversionData: [],
    dealPipelineData: [],
    revenueByMonth: [],
    topPerformers: [],
    activityData: [],
  });

  useEffect(() => {
    // Mock data - replace with actual API calls
    setData({
      salesData: [
        { month: 'Jan', sales: 45000, target: 50000 },
        { month: 'Feb', sales: 52000, target: 50000 },
        { month: 'Mar', sales: 48000, target: 55000 },
        { month: 'Apr', sales: 61000, target: 55000 },
        { month: 'May', sales: 55000, target: 60000 },
        { month: 'Jun', sales: 67000, target: 60000 },
      ],
      leadConversionData: [
        { stage: 'New', count: 120, percentage: 100 },
        { stage: 'Contacted', count: 85, percentage: 71 },
        { stage: 'Qualified', count: 45, percentage: 38 },
        { stage: 'Proposal', count: 25, percentage: 21 },
        { stage: 'Closed Won', count: 15, percentage: 13 },
      ],
      dealPipelineData: [
        { stage: 'Prospecting', value: 125000, count: 8 },
        { stage: 'Qualification', value: 95000, count: 6 },
        { stage: 'Proposal', value: 180000, count: 4 },
        { stage: 'Negotiation', value: 75000, count: 3 },
        { stage: 'Closed Won', value: 245000, count: 12 },
      ],
      revenueByMonth: [
        { month: 'Jan', revenue: 45000, deals: 8 },
        { month: 'Feb', revenue: 52000, deals: 10 },
        { month: 'Mar', revenue: 48000, deals: 7 },
        { month: 'Apr', revenue: 61000, deals: 12 },
        { month: 'May', revenue: 55000, deals: 9 },
        { month: 'Jun', revenue: 67000, deals: 14 },
      ],
      topPerformers: [
        { name: 'Jane Smith', deals: 15, revenue: 125000, conversion: 22 },
        { name: 'Bob Johnson', deals: 12, revenue: 98000, conversion: 18 },
        { name: 'Alice Brown', deals: 10, revenue: 87000, conversion: 20 },
        { name: 'Charlie Davis', deals: 8, revenue: 65000, conversion: 15 },
      ],
      activityData: [
        { day: 'Mon', calls: 45, emails: 120, meetings: 8 },
        { day: 'Tue', calls: 52, emails: 135, meetings: 12 },
        { day: 'Wed', calls: 48, emails: 125, meetings: 10 },
        { day: 'Thu', calls: 58, emails: 145, meetings: 15 },
        { day: 'Fri', calls: 42, emails: 110, meetings: 6 },
      ],
    });
  }, [timeRange]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const StatCard = ({ title, value, change, changeType, icon }) => (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            {icon}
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
                    <span>{change}</span>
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
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
          <p className="mt-1 text-sm text-gray-500">
            Track your sales performance and metrics
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="input"
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="quarter">Last Quarter</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$328,000"
          change="+12.5%"
          changeType="increase"
          icon={
            <div className="h-8 w-8 rounded-full bg-success-100 flex items-center justify-center">
              <span className="text-success-600 font-bold">💰</span>
            </div>
          }
        />
        <StatCard
          title="Deals Closed"
          value="45"
          change="+8.2%"
          changeType="increase"
          icon={
            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary-600 font-bold">🤝</span>
            </div>
          }
        />
        <StatCard
          title="Conversion Rate"
          value="18.5%"
          change="+2.1%"
          changeType="increase"
          icon={
            <div className="h-8 w-8 rounded-full bg-warning-100 flex items-center justify-center">
              <span className="text-warning-600 font-bold">📈</span>
            </div>
          }
        />
        <StatCard
          title="Active Leads"
          value="234"
          change="-5.3%"
          changeType="decrease"
          icon={
            <div className="h-8 w-8 rounded-full bg-danger-100 flex items-center justify-center">
              <span className="text-danger-600 font-bold">👥</span>
            </div>
          }
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Performance */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Sales Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#3b82f6" />
              <Bar dataKey="target" fill="#e5e7eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Conversion Funnel */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Lead Conversion Funnel</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data.leadConversionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="count" stroke="#3b82f6" fill="#93c5fd" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deal Pipeline Value */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Deal Pipeline Value</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.dealPipelineData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ stage, value }) => `${stage}: $${value.toLocaleString()}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.dealPipelineData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performers Table */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Top Performers</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Deals Closed
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Conversion Rate
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.topPerformers.map((performer, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {performer.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {performer.deals}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${performer.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {performer.conversion}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Activity Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Weekly Activity</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.activityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="calls" fill="#3b82f6" />
            <Bar dataKey="emails" fill="#10b981" />
            <Bar dataKey="meetings" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;
