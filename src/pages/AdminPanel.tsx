import React, { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { User, Notice, ForumTopic, Resource, Event, MarketplaceItem } from '../types';
import { 
  Users, 
  Bell, 
  MessageSquare, 
  BookOpen, 
  Calendar, 
  ShoppingCart, 
  Trash2, 
  Edit, 
  Eye,
  BarChart3,
  Shield,
  Settings
} from 'lucide-react';

const AdminPanel: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [topics, setTopics] = useState<ForumTopic[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const { userProfile } = useAuth();

  const isAdmin = userProfile?.roles.includes('admin');

  useEffect(() => {
    if (isAdmin) {
      fetchAllData();
    }
  }, [isAdmin]);

  const fetchAllData = async () => {
    try {
      const [usersSnap, noticesSnap, topicsSnap, resourcesSnap, eventsSnap, marketplaceSnap] = await Promise.all([
        getDocs(collection(db, 'users')),
        getDocs(collection(db, 'notices')),
        getDocs(collection(db, 'forumTopics')),
        getDocs(collection(db, 'resources')),
        getDocs(collection(db, 'events')),
        getDocs(collection(db, 'marketplace'))
      ]);

      setUsers(usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as User[]);
      setNotices(noticesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Notice[]);
      setTopics(topicsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ForumTopic[]);
      setResources(resourcesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Resource[]);
      setEvents(eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Event[]);
      setMarketplaceItems(marketplaceSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as MarketplaceItem[]);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (collection_name: string, itemId: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await deleteDoc(doc(db, collection_name, itemId));
      fetchAllData();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleApproveMarketplaceItem = async (itemId: string) => {
    try {
      await updateDoc(doc(db, 'marketplace', itemId), {
        status: 'available'
      });
      fetchAllData();
    } catch (error) {
      console.error('Error approving item:', error);
    }
  };

  if (!isAdmin) {
    return (
      <div className="text-center py-12">
        <Shield className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
        <p className="text-gray-600">You don't have permission to access the admin panel.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'notices', name: 'Notices', icon: Bell },
    { id: 'forums', name: 'Forums', icon: MessageSquare },
    { id: 'resources', name: 'Resources', icon: BookOpen },
    { id: 'events', name: 'Events', icon: Calendar },
    { id: 'marketplace', name: 'Marketplace', icon: ShoppingCart },
  ];

  const stats = [
    { name: 'Total Users', value: users.length, icon: Users, color: 'bg-blue-500' },
    { name: 'Notices', value: notices.length, icon: Bell, color: 'bg-green-500' },
    { name: 'Forum Topics', value: topics.length, icon: MessageSquare, color: 'bg-purple-500' },
    { name: 'Resources', value: resources.length, icon: BookOpen, color: 'bg-orange-500' },
    { name: 'Events', value: events.length, icon: Calendar, color: 'bg-red-500' },
    { name: 'Marketplace Items', value: marketplaceItems.length, icon: ShoppingCart, color: 'bg-teal-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Panel</h1>
        <p className="text-gray-600">Manage your college portal</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.name} className="bg-white p-6 rounded-lg border border-gray-200">
                      <div className="flex items-center">
                        <div className={`p-3 rounded-lg ${stat.color}`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="ml-4">
                          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                          <p className="text-sm text-gray-600">{stat.name}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">New user registered</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Notice posted</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">New forum topic created</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <button className="w-full text-left p-3 rounded-md hover:bg-gray-50 transition-colors">
                      Create Notice
                    </button>
                    <button className="w-full text-left p-3 rounded-md hover:bg-gray-50 transition-colors">
                      Manage Users
                    </button>
                    <button className="w-full text-left p-3 rounded-md hover:bg-gray-50 transition-colors">
                      Review Reports
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Branch</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.uid}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img
                              src={user.photoURL || `https://ui-avatars.com/api/?name=${user.username}&background=3b82f6&color=fff`}
                              alt={user.username}
                              className="h-8 w-8 rounded-full"
                            />
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{user.username}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.branch}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.year}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            {user.roles.join(', ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteItem('users', user.uid)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'notices' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Notice Management</h3>
              <div className="space-y-4">
                {notices.map((notice) => (
                  <div key={notice.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{notice.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{notice.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>By: {notice.postedByName}</span>
                          <span>Category: {notice.category}</span>
                          <span>{new Date(notice.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteItem('notices', notice.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'marketplace' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Marketplace Management</h3>
              <div className="space-y-4">
                {marketplaceItems.map((item) => (
                  <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>Seller: {item.sellerName}</span>
                          <span>Price: ₹{item.price}</span>
                          <span>Status: {item.status}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        {item.status === 'pending' && (
                          <button 
                            onClick={() => handleApproveMarketplaceItem(item.id)}
                            className="text-green-600 hover:text-green-900"
                          >
                            Approve
                          </button>
                        )}
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteItem('marketplace', item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add similar sections for other tabs */}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;