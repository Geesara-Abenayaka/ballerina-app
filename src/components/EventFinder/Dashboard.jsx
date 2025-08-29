import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, LogOut, Moon, Download } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const EventFinderDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    from: '2024-08-01',
    to: 'All',
    category: 'All',
    price: 'Anywhere',
    sort: 'Soonest'
  });

  // Mock events data
  const [events] = useState([
    {
      id: 1,
      title: 'Tech Conference',
      date: 'July 19, 2024, 9:00 AM',
      location: 'Convention Center',
      category: 'Technology',
      price: 'Free',
      image: '/api/placeholder/80/80',
      isFavorite: false
    },
    {
      id: 2,
      title: 'Art Exhibition',
      date: 'August 1, 2024, 11:00 AM',
      location: 'Downtown Gallery',
      category: 'Arts',
      price: 'Free',
      image: '/api/placeholder/80/80',
      isFavorite: false
    },
    {
      id: 3,
      title: 'Food Festival',
      date: 'September 5, 2024, 12:00 PM',
      location: 'Central Park',
      category: 'Food',
      price: 'Paid',
      image: '/api/placeholder/80/80',
      isFavorite: false
    },
    {
      id: 4,
      title: 'Concert',
      date: 'October 19, 2024 7:30 PM',
      location: 'Music Hall',
      category: 'Music',
      price: 'Paid',
      image: '/api/placeholder/80/80',
      isFavorite: false
    }
  ]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-white">Local Event Finder</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-white">
                <Moon size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:text-white">
                <Download size={20} />
              </button>
              <div className="flex items-center gap-2 text-white">
                <span>Welcome, {user?.name}</span>
                <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-400">
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Search and Filters */}
          <div className="lg:col-span-1">
            {/* Search */}
            <div className="card mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search events, venues, cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2">
                <MapPin size={16} />
                Search this area
              </button>
            </div>

            {/* Filters */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Filters</h3>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-300 mb-2">From</label>
                    <input
                      type="date"
                      value={filters.from}
                      onChange={(e) => handleFilterChange('from', e.target.value)}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-300 mb-2">To</label>
                    <select
                      value={filters.to}
                      onChange={(e) => handleFilterChange('to', e.target.value)}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                    >
                      <option>All</option>
                      <option>This Week</option>
                      <option>This Month</option>
                      <option>Next Month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option>All</option>
                    <option>Technology</option>
                    <option>Arts</option>
                    <option>Music</option>
                    <option>Food</option>
                    <option>Sports</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Price</label>
                  <select
                    value={filters.price}
                    onChange={(e) => handleFilterChange('price', e.target.value)}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option>Anywhere</option>
                    <option>Free</option>
                    <option>Paid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Sort</label>
                  <select
                    value={filters.sort}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option>Soonest</option>
                    <option>Latest</option>
                    <option>Most Popular</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
              </div>

              <button className="w-full mt-4 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg">
                Clear
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Events List */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">{events.length} events found</h2>
                </div>

                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="event-card">
                      <div className="flex gap-4">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-20 h-20 object-cover rounded-lg bg-gray-600"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-lg text-white">{event.title}</h3>
                              <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                <Calendar size={14} />
                                {event.date}
                              </div>
                              <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                                <MapPin size={14} />
                                {event.location}
                              </div>
                              <span className={`inline-block px-2 py-1 rounded text-xs ${
                                event.price === 'Free' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {event.price}
                              </span>
                            </div>
                            <button className="p-1 text-gray-400 hover:text-red-400">
                              <Heart size={16} />
                            </button>
                          </div>
                          
                          <div className="flex gap-2 mt-3">
                            <button className="btn btn-secondary text-sm">Save</button>
                            <button className="btn btn-secondary text-sm">Share</button>
                            <button className="btn btn-primary text-sm">Directions</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <button className="btn btn-secondary">Load more</button>
                  <button className="btn btn-primary ml-4">
                    <Heart size={16} />
                    Favorites
                  </button>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="hidden xl:block">
                <div className="bg-gray-800 rounded-lg h-96 flex items-center justify-center relative">
                  <div className="text-gray-400 text-center">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <p>Interactive Map</p>
                    <p className="text-sm">Event locations would be displayed here</p>
                  </div>
                  
                  {/* Mock map pins */}
                  <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <MapPin size={12} className="text-white" />
                  </div>
                  <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <MapPin size={12} className="text-white" />
                  </div>
                  <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <MapPin size={12} className="text-white" />
                  </div>
                  <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <MapPin size={12} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tabs */}
        <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 lg:hidden">
          <div className="flex">
            <button className="flex-1 py-4 text-center text-blue-400 border-r border-gray-700">
              All
            </button>
            <button className="flex-1 py-4 text-center text-gray-400">
              Favorites
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventFinderDashboard;
