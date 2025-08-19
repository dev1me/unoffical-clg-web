import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Filter, Heart, BookOpen, Clock, User } from 'lucide-react';
import { mockNotices } from '../lib/mockData';
import { formatDate } from '../lib/utils';
import EmptyState from '../components/Common/EmptyState';

const Notices: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedBranch, setSelectedBranch] = useState('all');

  const filters = [
    { id: 'all', label: 'All Notices' },
    { id: 'global', label: 'Global' },
    { id: 'branch', label: 'Branch Specific' },
    { id: 'urgent', label: 'Urgent' }
  ];

  const branches = ['all', 'CSE', 'ECE', 'ME', 'CE', 'EEE'];

  const filteredNotices = mockNotices.filter(notice => {
    if (selectedFilter === 'global') return notice.scope.global;
    if (selectedFilter === 'branch') return !notice.scope.global;
    if (selectedBranch !== 'all') return notice.scope.branch === selectedBranch;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Notice Board</h1>
          <p className="text-gray-600">
            Stay updated with the latest announcements and important information
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
            <Bell className="h-4 w-4 mr-2 inline" />
            Enable Notifications
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Branches</option>
                {branches.slice(1).map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Notices List */}
      {filteredNotices.length > 0 ? (
        <div className="space-y-4">
          {filteredNotices.map((notice, index) => (
            <div key={notice.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      {notice.scope.global ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Global
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {notice.scope.branch} - Year {notice.scope.year?.join(', ')}
                        </span>
                      )}
                      {index === 0 && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          New
                        </span>
                      )}
                    </div>
                    
                    <Link to={`/notices/${notice.id}`}>
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                        {notice.title}
                      </h3>
                    </Link>
                    
                    <p className="text-gray-600 mt-2 line-clamp-3">
                      {notice.body.replace(/[#*]/g, '').substring(0, 200)}...
                    </p>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{notice.authorName}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{formatDate(notice.createdAt)}</span>
                        </div>
                        {notice.attachments.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <BookOpen className="h-4 w-4" />
                            <span>{notice.attachments.length} attachment{notice.attachments.length !== 1 ? 's' : ''}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        {Object.entries(notice.reactions).map(([reaction, count]) => (
                          <button
                            key={reaction}
                            className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                          >
                            {reaction === 'like' && <Heart className="h-4 w-4" />}
                            {reaction === 'helpful' && <span>👍</span>}
                            {reaction === 'excited' && <span>🎉</span>}
                            {reaction === 'fire' && <span>🔥</span>}
                            <span>{count}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Bell className="h-12 w-12" />}
          title="No notices found"
          description="There are no notices matching your current filter criteria."
          action={
            <button
              onClick={() => {
                setSelectedFilter('all');
                setSelectedBranch('all');
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Clear Filters
            </button>
          }
        />
      )}
    </div>
  );
};

export default Notices;