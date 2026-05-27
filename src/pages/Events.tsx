import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Event, RSVP, db, generateId } from '../lib/localStorage';
import { Calendar, Plus, MapPin, Users, Clock } from 'lucide-react';

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { userProfile } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    endDate: '',
    location: '',
    club: '',
    maxAttendees: ''
  });

  const isAdmin = userProfile?.roles.includes('admin');

  useEffect(() => {
    fetchEvents();
    fetchRSVPs();
  }, []);

  const fetchEvents = () => {
    try {
      const eventsData = db
        .read<Event>('events')
        .sort((a, b) => a.date - b.date);
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRSVPs = () => {
    try {
      const rsvpsData = db.read<RSVP>('rsvps');
      setRsvps(rsvpsData);
    } catch (error) {
      console.error('Error fetching RSVPs:', error);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile || !isAdmin) return;

    try {
      const eventData: Event = {
        id: generateId(),
        title: formData.title,
        description: formData.description,
        date: new Date(formData.date).getTime(),
        endDate: formData.endDate ? new Date(formData.endDate).getTime() : undefined,
        location: formData.location,
        club: formData.club,
        organizer: userProfile.id,
        organizerName: userProfile.username,
        maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
        rsvpCount: 0,
        createdAt: Date.now()
      };

      db.create('events', eventData);
      setFormData({ title: '', description: '', date: '', endDate: '', location: '', club: '', maxAttendees: '' });
      setShowCreateForm(false);
      fetchEvents();
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const handleRSVP = async (eventId: string, status: 'going' | 'interested' | 'not_going') => {
    if (!userProfile) return;

    try {
      const existingRSVP = rsvps.find(
        (rsvp) => rsvp.eventId === eventId && rsvp.userId === userProfile.id
      );
      const event = events.find((entry) => entry.id === eventId);
      if (!event) return;

      let nextCount = event.rsvpCount;

      if (existingRSVP) {
        if (existingRSVP.status !== 'going' && status === 'going') nextCount += 1;
        if (existingRSVP.status === 'going' && status !== 'going') nextCount = Math.max(0, nextCount - 1);

        db.update<RSVP>('rsvps', existingRSVP.id, {
          status,
          timestamp: Date.now()
        });
      } else {
        const rsvpData: RSVP = {
          id: generateId(),
          eventId,
          userId: userProfile.id,
          userName: userProfile.username,
          status,
          timestamp: Date.now()
        };

        if (status === 'going') nextCount += 1;
        db.create('rsvps', rsvpData);
      }

      db.update<Event>('events', eventId, {
        rsvpCount: nextCount
      });

      fetchEvents();
      fetchRSVPs();
    } catch (error) {
      console.error('Error updating RSVP:', error);
    }
  };

  const getUserRSVP = (eventId: string) => {
    return rsvps.find((rsvp) => rsvp.eventId === eventId && rsvp.userId === userProfile?.id);
  };

  const getEventStatus = (event: Event) => {
    const now = Date.now();
    if (event.date > now) return 'upcoming';
    if (event.endDate && event.endDate > now) return 'ongoing';
    return 'past';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'past': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Campus Events</h1>
          <p className="text-gray-600">Discover and participate in exciting events</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </button>
        )}
      </div>

      {/* Create Event Form */}
      {showCreateForm && isAdmin && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Event</h3>
          <form onSubmit={handleCreateEvent} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Club/Organizer</label>
                <input
                  type="text"
                  value={formData.club}
                  onChange={(e) => setFormData({ ...formData, club: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date & Time</label>
                <input
                  type="datetime-local"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date & Time (Optional)</label>
                <input
                  type="datetime-local"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Attendees (Optional)</label>
                <input
                  type="number"
                  value={formData.maxAttendees}
                  onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Create Event
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setFormData({ title: '', description: '', date: '', endDate: '', location: '', club: '', maxAttendees: '' });
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events List */}
      {events.length > 0 ? (
        <div className="space-y-4">
          {events.map((event) => {
            const status = getEventStatus(event);
            const userRSVP = getUserRSVP(event.id);
            
            return (
              <div key={event.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                        {event.club && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            {event.club}
                          </span>
                        )}
                        {event.maxAttendees && event.rsvpCount >= event.maxAttendees && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Full
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4">
                        {event.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{new Date(event.date).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{event.rsvpCount} attending</span>
                          {event.maxAttendees && <span>/ {event.maxAttendees}</span>}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex-shrink-0">
                      {userProfile && status === 'upcoming' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleRSVP(event.id, 'going')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                              userRSVP?.status === 'going'
                                ? 'bg-green-600 text-white'
                                : 'bg-green-100 text-green-700 hover:bg-green-200'
                            }`}
                          >
                            Going
                          </button>
                          <button
                            onClick={() => handleRSVP(event.id, 'interested')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                              userRSVP?.status === 'interested'
                                ? 'bg-yellow-600 text-white'
                                : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            }`}
                          >
                            Interested
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events scheduled</h3>
          <p className="text-gray-500 mb-6">No events have been created yet.</p>
          {isAdmin && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create First Event
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Events;
