import React, { useState } from 'react';
import { MapLocation } from '../types';
import { MapPin, Search, Filter, Clock, Phone, Info } from 'lucide-react';

const CampusMap: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  // Mock campus locations
  const locations: MapLocation[] = [
    {
      id: '1',
      name: 'Central Library',
      type: 'library',
      coordinates: { x: 300, y: 200 },
      description: 'Main library with extensive collection of books, journals, and digital resources.',
      facilities: ['Reading Rooms', 'Computer Lab', 'Group Study Areas', 'Printing Services'],
      openHours: '8:00 AM - 10:00 PM',
      contact: 'library@college.edu'
    },
    {
      id: '2',
      name: 'Computer Science Lab',
      type: 'lab',
      coordinates: { x: 450, y: 150 },
      description: 'State-of-the-art computer lab with latest hardware and software.',
      facilities: ['High-end PCs', 'Programming Software', 'Network Lab', 'Server Room'],
      openHours: '9:00 AM - 6:00 PM',
      contact: 'cslab@college.edu'
    },
    {
      id: '3',
      name: 'Boys Hostel A',
      type: 'hostel',
      coordinates: { x: 150, y: 350 },
      description: 'Comfortable accommodation for male students with modern amenities.',
      facilities: ['Wi-Fi', 'Mess', 'Recreation Room', 'Laundry'],
      openHours: '24/7',
      contact: 'hostela@college.edu'
    },
    {
      id: '4',
      name: 'Girls Hostel B',
      type: 'hostel',
      coordinates: { x: 550, y: 350 },
      description: 'Safe and secure accommodation for female students.',
      facilities: ['Wi-Fi', 'Mess', 'Common Room', 'Security'],
      openHours: '24/7',
      contact: 'hostelb@college.edu'
    },
    {
      id: '5',
      name: 'Main Cafeteria',
      type: 'cafeteria',
      coordinates: { x: 350, y: 300 },
      description: 'Central dining facility serving variety of cuisines.',
      facilities: ['Multiple Counters', 'Seating Area', 'Outdoor Seating', 'Vending Machines'],
      openHours: '7:00 AM - 9:00 PM',
      contact: 'cafeteria@college.edu'
    },
    {
      id: '6',
      name: 'Administrative Block',
      type: 'admin',
      coordinates: { x: 250, y: 100 },
      description: 'Main administrative offices and departments.',
      facilities: ['Registrar Office', 'Accounts', 'HR Department', 'Principal Office'],
      openHours: '9:00 AM - 5:00 PM',
      contact: 'admin@college.edu'
    },
    {
      id: '7',
      name: 'Sports Complex',
      type: 'sports',
      coordinates: { x: 500, y: 250 },
      description: 'Complete sports facility with indoor and outdoor games.',
      facilities: ['Basketball Court', 'Badminton Courts', 'Gym', 'Cricket Ground'],
      openHours: '6:00 AM - 8:00 PM',
      contact: 'sports@college.edu'
    },
    {
      id: '8',
      name: 'Auditorium',
      type: 'other',
      coordinates: { x: 200, y: 250 },
      description: 'Main auditorium for events, seminars, and cultural programs.',
      facilities: ['AC Hall', 'Sound System', 'Projector', 'Stage'],
      openHours: 'Event Based',
      contact: 'events@college.edu'
    }
  ];

  const locationTypes = ['all', 'library', 'lab', 'hostel', 'cafeteria', 'admin', 'sports', 'other'];

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         location.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || location.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getLocationColor = (type: string) => {
    switch (type) {
      case 'library': return '#3B82F6'; // Blue
      case 'lab': return '#10B981'; // Green
      case 'hostel': return '#F59E0B'; // Yellow
      case 'cafeteria': return '#EF4444'; // Red
      case 'admin': return '#8B5CF6'; // Purple
      case 'sports': return '#06B6D4'; // Cyan
      case 'other': return '#6B7280'; // Gray
      default: return '#6B7280';
    }
  };

  const getLocationIcon = (type: string) => {
    switch (type) {
      case 'library': return '📚';
      case 'lab': return '🔬';
      case 'hostel': return '🏠';
      case 'cafeteria': return '🍽️';
      case 'admin': return '🏢';
      case 'sports': return '⚽';
      case 'other': return '🏛️';
      default: return '📍';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Campus Map</h1>
          <p className="text-gray-600">Navigate your way around the campus</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Locations</option>
                {locationTypes.slice(1).map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Interactive Campus Map</h3>
            <div className="relative bg-green-50 rounded-lg overflow-hidden" style={{ height: '500px' }}>
              {/* Campus Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200">
                {/* Roads */}
                <div className="absolute top-1/2 left-0 right-0 h-8 bg-gray-300 transform -translate-y-1/2"></div>
                <div className="absolute top-0 bottom-0 left-1/2 w-8 bg-gray-300 transform -translate-x-1/2"></div>
                
                {/* Campus Boundary */}
                <div className="absolute inset-4 border-4 border-green-600 rounded-lg bg-green-100 bg-opacity-50"></div>
                
                {/* Location Markers */}
                {filteredLocations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => setSelectedLocation(location)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
                    style={{
                      left: `${location.coordinates.x}px`,
                      top: `${location.coordinates.y}px`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shadow-lg border-2 border-white"
                      style={{ backgroundColor: getLocationColor(location.type) }}
                    >
                      <span className="text-xs">{getLocationIcon(location.type)}</span>
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                      {location.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-4">
              {locationTypes.slice(1).map(type => (
                <div key={type} className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getLocationColor(type) }}
                  ></div>
                  <span className="text-sm text-gray-600 capitalize">{type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="space-y-6">
          {selectedLocation ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: getLocationColor(selectedLocation.type) }}
                >
                  <span className="text-sm">{getLocationIcon(selectedLocation.type)}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{selectedLocation.name}</h3>
              </div>
              
              <p className="text-gray-600 mb-4">{selectedLocation.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{selectedLocation.openHours}</span>
                </div>
                
                {selectedLocation.contact && (
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{selectedLocation.contact}</span>
                  </div>
                )}
              </div>
              
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Facilities:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLocation.facilities.map(facility => (
                    <span
                      key={facility}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {facility}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Location</h3>
              <p className="text-gray-500">Click on any marker on the map to view details</p>
            </div>
          )}

          {/* Quick Access */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Access</h3>
            <div className="space-y-2">
              {locations.slice(0, 5).map(location => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location)}
                  className="w-full text-left p-3 rounded-md hover:bg-gray-50 transition-colors flex items-center space-x-3"
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs"
                    style={{ backgroundColor: getLocationColor(location.type) }}
                  >
                    {getLocationIcon(location.type)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{location.name}</p>
                    <p className="text-sm text-gray-500 capitalize">{location.type}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampusMap;