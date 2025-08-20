import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  GraduationCap, 
  Users, 
  MessageSquare, 
  BookOpen, 
  Calendar,
  Bell,
  TrendingUp
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { userProfile } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg p-8 text-white mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
              {userProfile?.avatar ? (
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <Users className="w-10 h-10 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold">
                Welcome back, {userProfile?.name?.split(' ')[0] || 'Student'}!
              </h1>
              <p className="text-blue-100 text-lg mt-1">
                {userProfile?.branch} • Year {userProfile?.year}
              </p>
              <p className="text-blue-200 text-sm mt-1">
                Ready to explore your college community?
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Notices</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">0</p>
                <p className="text-xs text-gray-500 mt-1">No notices yet</p>
              </div>
              <Bell className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Forum Discussions</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">0</p>
                <p className="text-xs text-gray-500 mt-1">Start a discussion</p>
              </div>
              <MessageSquare className="h-8 w-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Study Resources</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">0</p>
                <p className="text-xs text-gray-500 mt-1">Upload resources</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">0</p>
                <p className="text-xs text-gray-500 mt-1">No events scheduled</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Empty State Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome to Your College Hub!
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Your college community is just getting started. As students and faculty begin using the platform,
            you'll see notices, discussions, resources, and events appear here. Be among the first to contribute!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
              <Bell className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Stay Updated</h4>
              <p className="text-sm text-gray-600">Get the latest notices and announcements</p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-lg hover:border-green-300 hover:shadow-sm transition-all">
              <MessageSquare className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Join Discussions</h4>
              <p className="text-sm text-gray-600">Connect with peers and share knowledge</p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-lg hover:border-purple-300 hover:shadow-sm transition-all">
              <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Share Resources</h4>
              <p className="text-sm text-gray-600">Upload and access study materials</p>
            </div>
            
            <div className="p-6 border border-gray-200 rounded-lg hover:border-orange-300 hover:shadow-sm transition-all">
              <Calendar className="h-8 w-8 text-orange-600 mx-auto mb-3" />
              <h4 className="font-semibold text-gray-900 mb-2">Discover Events</h4>
              <p className="text-sm text-gray-600">Find and attend campus activities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;