import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  CalendarIcon,
  UserIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

const Tasks = () => {
  const { user } = useSelector((state) => state.auth);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockTasks = [
      {
        id: 1,
        title: 'Follow up with John Doe',
        description: 'Discuss proposal feedback and next steps',
        type: 'CALL',
        status: 'TODO',
        priority: 'HIGH',
        dueDate: '2024-01-20',
        assignedTo: 'Jane Smith',
        contact: 'John Doe',
        company: 'Tech Corp',
        createdAt: '2024-01-15',
      },
      {
        id: 2,
        title: 'Send marketing proposal',
        description: 'Prepare and send Q2 marketing campaign proposal',
        type: 'EMAIL',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        dueDate: '2024-01-18',
        assignedTo: 'Bob Johnson',
        contact: 'Jane Smith',
        company: 'Marketing Inc',
        createdAt: '2024-01-14',
      },
      {
        id: 3,
        title: 'Schedule demo with Sales Co',
        description: 'Product demonstration for sales team',
        type: 'MEETING',
        status: 'COMPLETED',
        priority: 'LOW',
        dueDate: '2024-01-16',
        assignedTo: 'Alice Brown',
        contact: 'Mike Wilson',
        company: 'Sales Co',
        createdAt: '2024-01-13',
      },
    ];

    setTimeout(() => {
      setTasks(mockTasks);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      TODO: 'badge-gray',
      IN_PROGRESS: 'badge-warning',
      COMPLETED: 'badge-success',
      CANCELLED: 'badge-danger',
    };
    return colors[status] || 'badge-gray';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      LOW: 'badge-gray',
      MEDIUM: 'badge-warning',
      HIGH: 'badge-primary',
      URGENT: 'badge-danger',
    };
    return colors[priority] || 'badge-gray';
  };

  const getTypeIcon = (type) => {
    const icons = {
      CALL: '📞',
      EMAIL: '✉️',
      MEETING: '👥',
      FOLLOW_UP: '🔄',
      DEMO: '🎯',
      PROPOSAL: '📄',
      OTHER: '📌',
    };
    return icons[type] || '📌';
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleTaskComplete = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: 'COMPLETED' }
        : task
    ));
  };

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
          <h1 className="text-2xl font-semibold text-gray-900">Tasks</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your tasks and activities
          </p>
        </div>
        <button className="btn btn-primary flex items-center">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add Task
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
                placeholder="Search tasks..."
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
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="input"
            >
              <option value="all">All Priority</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.map((task) => (
          <div key={task.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-lg">{getTypeIcon(task.type)}</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{task.title}</h3>
                  <div className="flex items-center mt-1 space-x-2">
                    <span className={`badge ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                    <span className={`badge ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                {task.status !== 'COMPLETED' && (
                  <button
                    onClick={() => handleTaskComplete(task.id)}
                    className="p-1 text-gray-400 hover:text-success-600"
                    title="Mark as complete"
                  >
                    <CheckIcon className="h-4 w-4" />
                  </button>
                )}
                <button className="p-1 text-gray-400 hover:text-primary-600">
                  <PencilIcon className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-danger-600">
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-600">{task.description}</p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
                <span>{task.contact} at {task.company}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <CalendarIcon className="h-4 w-4 text-gray-400 mr-2" />
                <span>Due: {task.dueDate}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <ClockIcon className="h-4 w-4 text-gray-400 mr-2" />
                <span>Assigned to: {task.assignedTo}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  Type: {task.type.replace('_', ' ')}
                </span>
                <span className="text-xs text-gray-500">
                  Created: {task.createdAt}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by adding your first task.
          </p>
        </div>
      )}
    </div>
  );
};

export default Tasks;
