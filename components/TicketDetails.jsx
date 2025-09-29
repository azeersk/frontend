import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
  ArrowLeft,
  Edit,
  MoreVertical,
  MessageSquare,
  Paperclip,
  Clock,
  User,
  Calendar,
  Tag,
  AlertTriangle,
  CheckCircle,
  Circle,
  Send,
  Image,
  FileText
} from 'lucide-react';

const TicketDetails = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Teams', path: '/teams' },
    { icon: Ticket, label: 'Tickets', path: '/tickets' },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/profile' }
  ];

  // Mock ticket data - in real app, this would come from API
  const ticket = {
    id: 'TK-001',
    title: 'Login page not loading on mobile devices',
    description: 'Users are unable to access the login page on mobile devices. The page shows a blank screen when accessed from smartphones and tablets. This issue affects both iOS and Android devices.',
    priority: 'High',
    status: 'In Progress',
    type: 'Bug',
    assignee: 'John Doe',
    reporter: 'Sarah Johnson',
    createdDate: '2024-01-15',
    dueDate: '2024-01-20',
    updatedDate: '2024-01-17',
    tags: ['UI', 'Mobile', 'Critical', 'Frontend'],
    attachments: [
      { name: 'screenshot-mobile-login.png', size: '2.4 MB', type: 'image' },
      { name: 'error-logs.txt', size: '156 KB', type: 'text' }
    ],
    comments: [
      {
        id: 1,
        author: 'John Doe',
        content: 'I\'ve started investigating this issue. It seems to be related to the responsive CSS not loading properly on mobile devices.',
        timestamp: '2024-01-17 10:30 AM',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
      },
      {
        id: 2,
        author: 'Sarah Johnson',
        content: 'Thanks for looking into this. I can provide more details if needed. The issue occurs specifically on Safari mobile and Chrome mobile.',
        timestamp: '2024-01-17 11:15 AM',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
      },
      {
        id: 3,
        author: 'Mike Chen',
        content: 'I\'ve reviewed the code and found the issue. The media queries are not properly configured for mobile viewports. I\'ll push a fix today.',
        timestamp: '2024-01-17 2:45 PM',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
      }
    ],
    history: [
      { action: 'Ticket created', user: 'Sarah Johnson', timestamp: '2024-01-15 9:00 AM' },
      { action: 'Assigned to John Doe', user: 'Admin', timestamp: '2024-01-15 9:15 AM' },
      { action: 'Status changed to In Progress', user: 'John Doe', timestamp: '2024-01-17 10:30 AM' },
      { action: 'Priority updated to High', user: 'John Doe', timestamp: '2024-01-17 10:35 AM' }
    ]
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'To Do': return 'bg-gray-100 text-gray-800';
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

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      // Here you would typically send the comment to your backend
      console.log('Adding comment:', newComment);
      setNewComment('');
    }
  };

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
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <button
                onClick={() => navigate('/tickets')}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Tickets</span>
              </button>
            </div>

            <div className="flex items-center space-x-4">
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
          {/* Ticket Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-2xl font-bold text-gray-900">{ticket.id}</h1>
                  <span className={`px-3 py-1 text-sm rounded-full ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                  <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(ticket.status)}`}>
                    {ticket.status}
                  </span>
                  <span className={`px-3 py-1 text-sm rounded-full ${getTypeColor(ticket.type)}`}>
                    {ticket.type}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{ticket.title}</h2>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-500" />
                <div>
                  <span className="text-gray-500">Assignee:</span>
                  <span className="ml-1 font-medium">{ticket.assignee}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-500" />
                <div>
                  <span className="text-gray-500">Reporter:</span>
                  <span className="ml-1 font-medium">{ticket.reporter}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <div>
                  <span className="text-gray-500">Created:</span>
                  <span className="ml-1 font-medium">{ticket.createdDate}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <div>
                  <span className="text-gray-500">Due:</span>
                  <span className="ml-1 font-medium">{ticket.dueDate}</span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {ticket.tags.map((tag, index) => (
                  <span key={index} className="flex items-center space-x-1 px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded">
                    <Tag className="w-3 h-3" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
              </div>

              {/* Attachments */}
              {ticket.attachments.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Attachments</h3>
                  <div className="space-y-3">
                    {ticket.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {attachment.type === 'image' ? (
                            <Image className="w-5 h-5 text-gray-500" />
                          ) : (
                            <FileText className="w-5 h-5 text-gray-500" />
                          )}
                          <div>
                            <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                            <p className="text-xs text-gray-500">{attachment.size}</p>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Comments */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Comments</h3>
                
                <div className="space-y-4 mb-6">
                  {ticket.comments.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <img
                        className="h-8 w-8 rounded-full"
                        src={comment.avatar}
                        alt={comment.author}
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                          <span className="text-xs text-gray-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-700">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddComment} className="border-t border-gray-200 pt-4">
                  <div className="flex space-x-3">
                    <img
                      className="h-8 w-8 rounded-full"
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                      alt="Your avatar"
                    />
                    <div className="flex-1">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows="3"
                      />
                      <div className="flex items-center justify-between mt-2">
                        <button
                          type="button"
                          className="flex items-center space-x-1 text-gray-500 hover:text-gray-700"
                        >
                          <Paperclip className="w-4 h-4" />
                          <span className="text-sm">Attach file</span>
                        </button>
                        <button
                          type="submit"
                          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                        >
                          <Send className="w-4 h-4" />
                          <span>Comment</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Activity Timeline */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Timeline</h3>
                <div className="space-y-4">
                  {ticket.history.map((item, index) => (
                    <div key={index} className="flex space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{item.action}</p>
                        <p className="text-xs text-gray-500">{item.user}  {item.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Mark as Resolved</span>
                  </button>
                  <button className="w-full flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <User className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">Reassign Ticket</span>
                  </button>
                  <button className="w-full flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-sm">Update Due Date</span>
                  </button>
                  <button className="w-full flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-sm">Escalate Ticket</span>
                  </button>
                </div>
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

export default TicketDetails;
