import React, { useState } from 'react';
import { Plus, Calendar, MapPin, Users, Edit, Trash2, LogOut, Eye } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const EventCreatorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Mock events data for the creator
  const [myEvents, setMyEvents] = useState([
    {
      id: 1,
      title: 'Tech Meetup 2024',
      date: '2024-09-15',
      time: '18:00',
      location: 'Tech Hub Downtown',
      attendees: 45,
      maxAttendees: 100,
      status: 'Published',
      description: 'A networking event for tech professionals',
      category: 'Technology'
    },
    {
      id: 2,
      title: 'Art Workshop',
      date: '2024-09-20',
      time: '14:00',
      location: 'Creative Studio',
      attendees: 12,
      maxAttendees: 20,
      status: 'Draft',
      description: 'Learn watercolor painting techniques',
      category: 'Arts'
    },
    {
      id: 3,
      title: 'Music Concert',
      date: '2024-10-05',
      time: '20:00',
      location: 'City Park Amphitheater',
      attendees: 250,
      maxAttendees: 300,
      status: 'Published',
      description: 'Live music performance featuring local artists',
      category: 'Music'
    }
  ]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setMyEvents(events => events.filter(event => event.id !== eventId));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-white">Event Creator Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Total Events</h3>
                <p className="text-3xl font-bold text-blue-400">{myEvents.length}</p>
              </div>
              <Calendar className="text-blue-400" size={32} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Published</h3>
                <p className="text-3xl font-bold text-green-400">
                  {myEvents.filter(e => e.status === 'Published').length}
                </p>
              </div>
              <Eye className="text-green-400" size={32} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Total Attendees</h3>
                <p className="text-3xl font-bold text-purple-400">
                  {myEvents.reduce((sum, event) => sum + event.attendees, 0)}
                </p>
              </div>
              <Users className="text-purple-400" size={32} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Drafts</h3>
                <p className="text-3xl font-bold text-yellow-400">
                  {myEvents.filter(e => e.status === 'Draft').length}
                </p>
              </div>
              <Edit className="text-yellow-400" size={32} />
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">My Events</h2>
          <Link 
            to="/create-event" 
            className="btn btn-primary"
          >
            <Plus size={16} />
            Create New Event
          </Link>
        </div>

        {/* Events List */}
        <div className="grid gap-6">
          {myEvents.length === 0 ? (
            <div className="card text-center py-12">
              <Calendar className="mx-auto text-gray-400 mb-4" size={64} />
              <h3 className="text-xl font-semibold text-white mb-2">No Events Yet</h3>
              <p className="text-gray-400 mb-6">Create your first event to get started</p>
              <Link to="/create-event" className="btn btn-primary">
                <Plus size={16} />
                Create Event
              </Link>
            </div>
          ) : (
            myEvents.map((event) => (
              <div key={event.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 bg-gray-600 rounded-lg flex items-center justify-center">
                        <Calendar className="text-gray-300" size={32} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-1">{event.title}</h3>
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(event.status)}`}>
                              {event.status}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <button className="btn btn-secondary btn-sm">
                              <Edit size={14} />
                              Edit
                            </button>
                            <button 
                              onClick={() => handleDeleteEvent(event.id)}
                              className="btn btn-secondary btn-sm text-red-400 hover:text-red-300"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-gray-300">
                            <Calendar size={16} />
                            <span>{event.date} at {event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <MapPin size={16} />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <Users size={16} />
                            <span>{event.attendees}/{event.maxAttendees} attendees</span>
                          </div>
                        </div>

                        <p className="text-gray-400 mb-4">{event.description}</p>

                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-400 mb-1">
                            <span>Registration Progress</span>
                            <span>{Math.round((event.attendees / event.maxAttendees) * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button className="btn btn-secondary btn-sm">View Details</button>
                          <button className="btn btn-secondary btn-sm">Manage Attendees</button>
                          {event.status === 'Published' && (
                            <button className="btn btn-primary btn-sm">Share Event</button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCreatorDashboard;
