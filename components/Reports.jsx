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
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  Clock,
  CheckCircle,
  AlertTriangle,
  Bug,
  Code,
  Wrench
} from 'lucide-react';

const Reports = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeRange, setTimeRange] = useState('30d');
  const navigate = useNavigate();

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Teams', path: '/teams' },
    { icon: Ticket, label: 'Tickets', path: '/tickets' },
    { icon: BarChart3, label: 'Reports', path: '/reports', active: true },
    { icon: Settings, label: 'Settings', path: '/profile' }
  ];

  const ticketStats = {
    total: 247,
    open: 23,
    resolved: 189,
    inProgress: 35,
    critical: 5,
    high: 18,
    medium: 45,
    low: 15
  };

  const teamPerformance = [
    { name: 'John Doe', role: 'Developer', ticketsAssigned: 12, ticketsResolved: 28, avgResolutionTime: '2.3 days', efficiency: 95 },
    { name: 'Jane Smith', role: 'QA Engineer', ticketsAssigned: 8, ticketsResolved: 15, avgResolutionTime: '1.8 days', efficiency: 88 },
    { name: 'Mike Chen', role: 'DevOps', ticketsAssigned: 15, ticketsResolved: 22, avgResolutionTime: '3.1 days', efficiency: 92 },
    { name: 'David Wilson', role: 'Developer', ticketsAssigned: 10, ticketsResolved: 18, avgResolutionTime: '2.7 days', efficiency: 90 },
    { name: 'Alice Brown', role: 'QA Engineer', ticketsAssigned: 6, ticketsResolved: 12, avgResolutionTime: '1.5 days', efficiency: 85 }
  ];

  const monthlyTrends = [
    { month: 'Jan', created: 45, resolved: 38, open: 7 },
    { month: 'Feb', created: 52, resolved: 48, open: 11 },
    { month: 'Mar', created: 38, resolved: 42, open: 7 },
    { month: 'Apr', created: 61, resolved: 55, open: 13 },
    { month: 'May', created: 48, resolved: 52, open: 9 },
    { month: 'Jun', created: 55, resolved: 49, open: 15 }
  ];

  const priorityDistribution = [
    { priority: 'Critical', count: 5, percentage: 8.1, color: 'bg-red-500' },
    { priority: 'High', count: 18, percentage: 29.0, color: 'bg-orange-500' },
    { priority: 'Medium', count: 45, percentage: 72.6, color: 'bg-yellow-500' },
    { priority: 'Low', count: 15, percentage: 24.2, color: 'bg-green-500' }
  ];

  const slaMetrics = {
    averageResolutionTime: '2.4 days',
    slaCompliance: 87.5,
    firstResponseTime: '4.2 hours',
    escalationRate: 12.3
  };

  const SimpleChart = ({ data, title, type = 'bar' }) => {
    const maxValue = Math.max(...data.map(d => d.value || d.created || d.resolved));
    
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${item.color || 'bg-blue-500'}`}></div>
                <span className="text-sm text-gray-700">{item.name || item.month || item.priority}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${item.color || 'bg-blue-500'}`}
                    style={{ width: `${((item.value || item.created || item.count) / maxValue) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 w-12 text-right">
                  {item.value || item.created || item.count}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const MetricCard = ({ title, value, change, icon: Icon, color, trend }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          <div className={`flex items-center mt-2 text-sm ${
            trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600'
          }`}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> : 
             trend === 'down' ? <TrendingDown className="w-4 h-4 mr-1" /> : null}
            {change}
          </div>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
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
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="1y">Last year</option>
                </select>
              </div>

              <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>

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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600 mt-2">Comprehensive insights into your ticket management performance.</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Tickets"
              value={ticketStats.total}
              change="+12% from last month"
              icon={Ticket}
              color="bg-blue-500"
              trend="up"
            />
            <MetricCard
              title="Resolution Rate"
              value="76.5%"
              change="+3.2% from last month"
              icon={CheckCircle}
              color="bg-green-500"
              trend="up"
            />
            <MetricCard
              title="Avg. Resolution Time"
              value={slaMetrics.averageResolutionTime}
              change="-0.5 days from last month"
              icon={Clock}
              color="bg-orange-500"
              trend="up"
            />
            <MetricCard
              title="SLA Compliance"
              value={`${slaMetrics.slaCompliance}%`}
              change="+2.1% from last month"
              icon={BarChart3}
              color="bg-purple-500"
              trend="up"
            />
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <SimpleChart
              data={monthlyTrends.map(m => ({ ...m, value: m.created }))}
              title="Tickets Created Over Time"
            />
            <SimpleChart
              data={priorityDistribution}
              title="Priority Distribution"
            />
          </div>

          {/* Team Performance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Team Performance</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team Member</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resolved</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg. Resolution</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Efficiency</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {teamPerformance.map((member, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            className="h-8 w-8 rounded-full"
                            src={`https://images.unsplash.com/photo-${1472099645785 + index}?w=32&h=32&fit=crop&crop=face`}
                            alt={member.name}
                          />
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">{member.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          {member.role === 'Developer' ? <Code className="w-4 h-4 mr-2" /> :
                           member.role === 'QA Engineer' ? <Bug className="w-4 h-4 mr-2" /> :
                           <Wrench className="w-4 h-4 mr-2" />}
                          {member.role}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.ticketsAssigned}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.ticketsResolved}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.avgResolutionTime}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${member.efficiency}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-900">{member.efficiency}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SLA Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">First Response Time</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{slaMetrics.firstResponseTime}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Escalation Rate</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{slaMetrics.escalationRate}%</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Open Tickets</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{ticketStats.open}</p>
                </div>
                <Ticket className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Critical Issues</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{ticketStats.critical}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>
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

export default Reports;
