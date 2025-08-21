import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, query, orderBy, doc, updateDoc, increment, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { ForumTopic, ForumReply } from '../types';
import { MessageSquare, Plus, ThumbsUp, ThumbsDown, Reply, Clock, User } from 'lucide-react';

const Forums: React.FC = () => {
  const [topics, setTopics] = useState<ForumTopic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
  const [replies, setReplies] = useState<ForumReply[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const { userProfile } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: ''
  });

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const q = query(collection(db, 'forumTopics'), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      const topicsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ForumTopic[];
      setTopics(topicsData);
    } catch (error) {
      console.error('Error fetching topics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReplies = async (topicId: string) => {
    try {
      const q = query(collection(db, 'forumReplies'), orderBy('timestamp', 'asc'));
      const querySnapshot = await getDocs(q);
      const repliesData = querySnapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(reply => reply.topicId === topicId) as ForumReply[];
      setReplies(repliesData);
    } catch (error) {
      console.error('Error fetching replies:', error);
    }
  };

  const handleCreateTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile) return;

    try {
      const topicData = {
        title: formData.title,
        description: formData.description,
        author: userProfile.uid,
        authorName: userProfile.username,
        timestamp: Date.now(),
        upvotes: 0,
        downvotes: 0,
        replyCount: 0,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      };

      await addDoc(collection(db, 'forumTopics'), topicData);
      setFormData({ title: '', description: '', tags: '' });
      setShowCreateForm(false);
      fetchTopics();
    } catch (error) {
      console.error('Error creating topic:', error);
    }
  };

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile || !selectedTopic || !replyContent.trim()) return;

    try {
      const replyData = {
        topicId: selectedTopic.id,
        content: replyContent,
        author: userProfile.uid,
        authorName: userProfile.username,
        timestamp: Date.now(),
        upvotes: 0,
        downvotes: 0
      };

      await addDoc(collection(db, 'forumReplies'), replyData);
      
      // Update reply count
      await updateDoc(doc(db, 'forumTopics', selectedTopic.id), {
        replyCount: increment(1)
      });

      setReplyContent('');
      fetchReplies(selectedTopic.id);
      fetchTopics();
    } catch (error) {
      console.error('Error adding reply:', error);
    }
  };

  const handleVote = async (type: 'upvote' | 'downvote', itemType: 'topic' | 'reply', itemId: string) => {
    if (!userProfile) return;

    try {
      const collection_name = itemType === 'topic' ? 'forumTopics' : 'forumReplies';
      const field = type === 'upvote' ? 'upvotes' : 'downvotes';
      
      await updateDoc(doc(db, collection_name, itemId), {
        [field]: increment(1)
      });

      if (itemType === 'topic') {
        fetchTopics();
      } else {
        fetchReplies(selectedTopic!.id);
      }
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const selectTopic = (topic: ForumTopic) => {
    setSelectedTopic(topic);
    fetchReplies(topic.id);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (selectedTopic) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSelectedTopic(null)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Topics
          </button>
        </div>

        {/* Topic Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedTopic.title}</h1>
              <p className="text-gray-600 mb-4">{selectedTopic.description}</p>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{selectedTopic.authorName}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{new Date(selectedTopic.timestamp).toLocaleDateString()}</span>
                </div>
              </div>

              {selectedTopic.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedTopic.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleVote('upvote', 'topic', selectedTopic.id)}
                className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-green-50 text-green-600 transition-colors"
              >
                <ThumbsUp className="h-4 w-4" />
                <span>{selectedTopic.upvotes}</span>
              </button>
              <button
                onClick={() => handleVote('downvote', 'topic', selectedTopic.id)}
                className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-red-50 text-red-600 transition-colors"
              >
                <ThumbsDown className="h-4 w-4" />
                <span>{selectedTopic.downvotes}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Reply Form */}
        {userProfile && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Reply</h3>
            <form onSubmit={handleReply} className="space-y-4">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Write your reply..."
                required
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
              >
                <Reply className="h-4 w-4 mr-2" />
                Post Reply
              </button>
            </form>
          </div>
        )}

        {/* Replies */}
        <div className="space-y-4">
          {replies.map((reply) => (
            <div key={reply.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span className="font-medium">{reply.authorName}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(reply.timestamp).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <p className="text-gray-700">{reply.content}</p>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => handleVote('upvote', 'reply', reply.id)}
                    className="flex items-center space-x-1 px-2 py-1 rounded-md hover:bg-green-50 text-green-600 transition-colors"
                  >
                    <ThumbsUp className="h-4 w-4" />
                    <span>{reply.upvotes}</span>
                  </button>
                  <button
                    onClick={() => handleVote('downvote', 'reply', reply.id)}
                    className="flex items-center space-x-1 px-2 py-1 rounded-md hover:bg-red-50 text-red-600 transition-colors"
                  >
                    <ThumbsDown className="h-4 w-4" />
                    <span>{reply.downvotes}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Discussion Forums</h1>
          <p className="text-gray-600">Connect with peers and share knowledge</p>
        </div>
        {userProfile && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Topic
          </button>
        )}
      </div>

      {/* Create Topic Form */}
      {showCreateForm && userProfile && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Topic</h3>
          <form onSubmit={handleCreateTopic} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., programming, help, discussion"
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Create Topic
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setFormData({ title: '', description: '', tags: '' });
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Topics List */}
      {topics.length > 0 ? (
        <div className="space-y-4">
          {topics.map((topic) => (
            <div key={topic.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer" onClick={() => selectTopic(topic)}>
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                      {topic.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {topic.description}
                    </p>

                    {topic.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {topic.tags.map(tag => (
                          <span key={tag} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{topic.authorName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{topic.replyCount} replies</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(topic.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <div className="flex items-center space-x-1 text-green-600">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{topic.upvotes}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-red-600">
                      <ThumbsDown className="h-4 w-4" />
                      <span>{topic.downvotes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No discussions yet</h3>
          <p className="text-gray-500 mb-6">Be the first to start a discussion!</p>
          {userProfile && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Start Discussion
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Forums;