import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  MessageSquare,
  BookOpen,
  Calendar,
  TrendingUp,
  Users,
  Star,
  ArrowRight,
  Clock,
  Heart,
  Download,
  Eye
} from 'lucide-react';
import { mockNotices, mockThreads, mockResources, mockEvents, currentUser } from '../lib/mockData';
import { formatDate, formatFileSize } from '../lib/utils';

const Dashboard: React.FC = () => {
  const quickStats = [
    {
      label: 'Forum Posts',
      value: '24',
      change: '+3 this week',
      icon: <MessageSquare className="h-5 w-5" />,
      color: 'text-blue-600'
    },
    {
      label: 'Resources Shared',
      value: '12',
      change: '+2 this month',
      icon: <BookOpen className="h-5 w-5" />,
      color: 'text-green-600'
    },
    {
      label: 'Events Attended',
      value: '8',
      change: '2 upcoming',
      icon: <Calendar className="h-5 w-5" />,
      color: 'text-purple-600'
    },
    {
      label: 'Hub Points',
      value: '1,247',
      change: 'Rank #156',
      icon: <Star className="h-5 w-5" />,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg p-6 text-white">
        <div className="flex items-center space-x-4">
          <img
            src={currentUser.photoURL}
            alt={currentUser.name}
            className="h-16 w-16 rounded-full border-4 border-white/20"
          />
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {currentUser.name.split(' ')[0]}!</h1>
            <p className="text-blue-100">
              {currentUser.branch} • Year {currentUser.year} • {currentUser.interests.join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Notices */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-blue-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Recent Notices</h2>
                </div>
                <Link
                  to="/notices"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                >
                  View All <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {mockNotices.slice(0, 3).map((notice) => (
                <div key={notice.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link to={`/notices/${notice.id}`} className="block">
                        <h3 className="text-sm font-medium text-gray-900 hover:text-blue-600">
                          {notice.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                          {notice.body.replace(/[#*]/g, '').substring(0, 120)}...
                        </p>
                        <div className="flex items-center mt-2 space-x-4 text-xs text-gray-400">
                          <span>{notice.authorName}</span>
                          <span>{formatDate(notice.createdAt)}</span>
                          <div className="flex items-center space-x-2">
                            <Heart className="h-3 w-3" />
                            <span>{notice.reactions.like || 0}</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Discussions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Active Discussions</h2>
                </div>
                <Link
                  to="/forums"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
                >
                  View Forums <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {mockThreads.slice(0, 3).map((thread) => (
                <div key={thread.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <Link to={`/forums/thread/${thread.id}`} className="block">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 hover:text-blue-600">
                          {thread.title}
                        </h3>
                        <div className="flex items-center mt-1 space-x-2">
                          {thread.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center mt-2 space-x-4 text-xs text-gray-400">
                          <span>{thread.authorName}</span>
                          <span>{formatDate(thread.lastActivity)}</span>
                          <span>{thread.postCount} replies</span>
                        </div>
                      </div>
                      {thread.isPinned && (
                        <Star className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                      )}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
                </div>
                <Link
                  to="/events"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View All
                </Link>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {mockEvents.slice(0, 2).map((event) => (
                <Link key={event.id} to={`/events/${event.id}`} className="block">
                  <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all">
                    <h3 className="font-medium text-gray-900 text-sm">{event.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                    <div className="flex items-center mt-2 text-xs text-gray-400">
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{formatDate(event.start)}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-blue-600">
                        {event.rsvpCount} attending
                      </span>
                      {event.clubName && (
                        <span className="text-xs text-gray-500">
                          by {event.clubName}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Popular Resources */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-orange-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Popular Resources</h2>
                </div>
                <Link
                  to="/resources"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Browse All
                </Link>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {mockResources.slice(0, 3).map((resource) => (
                <div key={resource.id} className="flex items-start space-x-3">
                  <div className="text-2xl">📄</div>
                  <div className="flex-1 min-w-0">
                    <Link to={`/resources/${resource.id}`}>
                      <h3 className="text-sm font-medium text-gray-900 hover:text-blue-600">
                        {resource.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatFileSize(resource.size)} • {resource.uploaderName}
                    </p>
                    <div className="flex items-center mt-1 space-x-3 text-xs text-gray-400">
                      <div className="flex items-center">
                        <Download className="h-3 w-3 mr-1" />
                        <span>{resource.downloadCount}</span>
                      </div>
                      <span>{formatDate(resource.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/forums/new"
                  className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-sm font-medium text-gray-700 hover:text-blue-700"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  New Post
                </Link>
                <Link
                  to="/resources/upload"
                  className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Upload
                </Link>
                <Link
                  to="/events/create"
                  className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all text-sm font-medium text-gray-700 hover:text-purple-700"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Create Event
                </Link>
                <Link
                  to="/marketplace/new"
                  className="flex items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-all text-sm font-medium text-gray-700 hover:text-orange-700"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Sell Item
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;