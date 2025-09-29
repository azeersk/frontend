import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Home, 
  Users, 
  Ticket, 
  BarChart3, 
  Settings, 
  Bell, 
  Search,
  Plus,
  Filter,
  Grid3X3,
  List,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  Circle,
  MoreVertical,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';

const TicketManagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    assignee: 'all'
  });
  const navigate = useNavigate();

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Teams', path: '/teams' },
    { icon: Ticket, label: 'Tickets', path: '/tickets', active: true },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/profile' }
  ];

  const tickets = [
    {
      id: 'TK-001',
      title: 'Login page not loading on mobile devices',
      description: 'Users are unable to access the login page on mobile devices. The page shows a blank screen.',
      priority: 'High',
      status: 'To Do',
      assignee: 'John Doe',
      reporter: 'Sarah Johnson',
      createdDate: '2024-01-15',
      dueDate: '2024-01-20',
      tags: ['UI', 'Mobile', 'Critical'],
      type: 'Bug'
    },
    {
      id: 'TK-002',
      title: 'Database connection timeout error',
      description: 'Application frequently shows database connection timeout errors during peak hours.',
      priority: 'Critical',
      status: 'In Progress',
      assignee: 'Mike Chen',
      reporter: 'Lisa Wang',
      createdDate: '2024-01-14',
      dueDate: '2024-01-18',
      tags: ['Backend', 'Database', 'Performance'],
      type: 'Bug'
    },
    {
      id: 'TK-003',
      title: 'Implement user profile picture upload',
      description: 'Add functionality for users to upload and update their profile pictures.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'David Wilson',
      reporter: 'Product Team',
      createdDate: '2024-01-13',
      dueDate: '2024-01-25',
      tags: ['Feature', 'Frontend', 'User Management'],
      type: 'Task'
    },
    {
      id: 'TK-004',
      title: 'UI button alignment issue on dashboard',
      description: 'Buttons on the dashboard are not properly aligned with the grid system.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Alice Brown',
      reporter: 'QA Team',
      createdDate: '2024-01-10',
      dueDate: '2024-01-15',
      tags: ['UI', 'Frontend', 'Layout'],
      type: 'Bug'
    },
    {
      id: 'TK-005',
      title: 'API response time optimization',
      description: 'Optimize API response times for better user experience.',
      priority: 'High',
      status: 'To Do',
      assignee: 'Bob Smith',
      reporter: 'DevOps Team',
      createdDate: '2024-01-12',
      dueDate: '2024-01-22',
      tags: ['Backend', 'Performance', 'API'],
      type: 'Task'
    },
    {
      id: 'TK-006',
      title: 'Add dark mode support',
      description: 'Implement dark mode theme for the application.',
      priority: 'Medium',
      status: 'Resolved',
      assignee: 'Emma Davis',
      reporter: 'Design Team',
      createdDate: '2024-01-08',
      dueDate: '2024-01-20',
      tags: ['Feature', 'UI', 'Theme'],
      type: 'Task'
    }
  ];

  const statusColumns = [
    { id: 'To Do', title: 'To Do', color: 'gray' },
    { id: 'In Progress', title: 'In Progress', color: 'blue' },
    { id: 'Resolved', title: 'Resolved', color: 'green' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Bug': return 'bg-red-100 text-red-800';
      case 'Task': return 'bg-blue-100 text-blue-800';
      case 'Feature': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredTickets = tickets.filter(ticket => {
    if (filters.status !== 'all' && ticket.status !== filters.status) return false;
    if (filters.priority !== 'all' && ticket.priority !== filters.priority) return false;
    if (filters.assignee !== 'all' && ticket.assignee !== filters.assignee) return false;
    return true;
  });

  const getTicketsByStatus = (status) => {
    return filteredTickets.filter(ticket => ticket.status === status);
  };

  const TicketCard = ({ ticket }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 hover:shadow-md transition-shadow cursor-pointer"
         onClick={() => navigate(`/ticket/${ticket.id}`)}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm font-medium text-gray-900">{ticket.id}</span>
        <div className="flex items-center space-x-1">
          <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>
            {ticket.priority}
          </span>
          <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(ticket.type)}`}>
            {ticket.type}
          </span>
        </div>
      </div>
      <h4 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">{ticket.title}</h4>
      <p className="text-xs text-gray-600 mb-3 line-clamp-2">{ticket.description}</p>
      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
        <span>Assigned to: {ticket.assignee}</span>
        <span>{ticket.createdDate}</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {ticket.tags.map((tag, index) => (
          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  const TicketRow = ({ ticket }) => (
    <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/ticket/${ticket.id}`)}>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{ticket.id}</td>
      <td className="px-6 py-4">
        <div>
          <div className="text-sm font-medium text-gray-900">{ticket.title}</div>
          <div className="text-sm text-gray-500 line-clamp-1">{ticket.description}</div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>
          {ticket.priority}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(ticket.type)}`}>
          {ticket.type}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.assignee}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 py-1 text-xs rounded-full ${
          ticket.status === 'Resolved' ? 'bg-green-100 text-green-800' :
          ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {ticket.status}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{ticket.createdDate}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex items-center space-x-2">
          <button className="text-blue-600 hover:text-blue-900">
            <Eye className="w-4 h-4" />
          </button>
          <button className="text-gray-600 hover:text-gray-900">
            <Edit className="w-4 h-4" />
          </button>
          <button className="text-red-600 hover:text-red-900">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Ticket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">TrackNow</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="mt-8 px-4">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 mb-2 rounded-lg text-left transition-colors ${
                item.active
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search tickets..."
                  className="pl-10 pr-4 py-2 w-80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center space-x-3">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium text-gray-700">John Manager</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Ticket Management</h1>
              <p className="text-gray-600 mt-2">Manage and track all your team's tickets.</p>
            </div>
            <button
              onClick={() => navigate('/ticketCreate')}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Create Ticket</span>
            </button>
          </div>

          {/* Filters and View Controls */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Filters:</span>
                </div>
                
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <select
                  value={filters.priority}
                  onChange={(e) => setFilters({...filters, priority: e.target.value})}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Priority</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>

                <select
                  value={filters.assignee}
                  onChange={(e) => setFilters({...filters, assignee: e.target.value})}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Assignees</option>
                  <option value="John Doe">John Doe</option>
                  <option value="Jane Smith">Jane Smith</option>
                  <option value="Mike Chen">Mike Chen</option>
                  <option value="David Wilson">David Wilson</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('kanban')}
                  className={`p-2 rounded-md ${viewMode === 'kanban' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Kanban View */}
          {viewMode === 'kanban' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {statusColumns.map((column) => (
                <div key={column.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">{column.title}</h3>
                    <span className="bg-gray-200 text-gray-700 text-sm px-2 py-1 rounded-full">
                      {getTicketsByStatus(column.id).length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {getTicketsByStatus(column.id).map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* List View */}
          {viewMode === 'list' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredTickets.map((ticket) => (
                      <TicketRow key={ticket.id} ticket={ticket} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default TicketManagement;
