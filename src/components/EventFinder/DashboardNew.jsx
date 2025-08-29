import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, LogOut, Moon, Download, User, Heart, Share, Navigation } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const EventFinderDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    from: '08/01/2024',
    to: 'All',
    category: 'All',
    price: 'Anywhere',
    sort: 'Soonest'
  });

  const events = [
    {
      id: 1,
      title: 'Tech Conference',
      date: 'July 19, 2024, 9:00 AM',
      location: 'Convention Center',
      category: 'NEW',
      price: 'Free',
      image: '🏢',
      isFavorite: false
    },
    {
      id: 2,
      title: 'Art Exhibition',
      date: 'August 1, 2024, 11:00 AM',
      location: 'Downtown Gallery',
      category: 'Arts',
      price: 'Free',
      image: '🎨',
      isFavorite: false
    },
    {
      id: 3,
      title: 'Food Festival',
      date: 'September 5, 2024, 12:00 PM',
      location: 'Central Park',
      category: 'Food',
      price: 'Paid',
      image: '🍕',
      isFavorite: false
    },
    {
      id: 4,
      title: 'Concert',
      date: 'October 19, 2024 7:30 PM',
      location: 'Music Hall',
      category: 'Music',
      price: 'Paid',
      image: '🎵',
      isFavorite: false
    }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      backgroundColor: '#0f172a',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '70px',
        backgroundColor: '#1e293b',
        borderBottom: '1px solid #334155',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 1000
      }}>
        <h1 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>
          Local Event Finder
        </h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button style={{
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '6px'
          }}>
            <Moon size={20} />
          </button>
          <button style={{
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '6px'
          }}>
            <Download size={20} />
          </button>
          <span style={{ color: '#e2e8f0', fontSize: '14px' }}>
            Welcome, {user?.name || 'User'}
          </span>
          <button 
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '6px'
            }}
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div style={{
        display: 'flex',
        width: '100%',
        marginTop: '70px'
      }}>
        {/* Left Sidebar - Search and Filters */}
        <div style={{
          width: '350px',
          backgroundColor: '#1e293b',
          padding: '24px',
          borderRight: '1px solid #334155',
          overflowY: 'auto'
        }}>
          {/* Search */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{
              position: 'relative',
              marginBottom: '16px'
            }}>
              <Search 
                size={20} 
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748b'
                }}
              />
              <input
                type="text"
                placeholder="Search events, venues, cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 48px',
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#e2e8f0',
                  fontSize: '14px'
                }}
              />
            </div>
            
            <button style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <MapPin size={16} />
              Search this area
            </button>
          </div>

          {/* Filters */}
          <div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              marginBottom: '20px',
              color: '#f8fafc'
            }}>
              Filters
            </h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '6px', 
                    fontSize: '14px',
                    color: '#cbd5e1'
                  }}>
                    From
                  </label>
                  <input
                    type="text"
                    value={filters.from}
                    onChange={(e) => setFilters({...filters, from: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '6px',
                      color: '#e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '6px', 
                    fontSize: '14px',
                    color: '#cbd5e1'
                  }}>
                    To
                  </label>
                  <select
                    value={filters.to}
                    onChange={(e) => setFilters({...filters, to: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '6px',
                      color: '#e2e8f0',
                      fontSize: '14px'
                    }}
                  >
                    <option>All</option>
                    <option>This Week</option>
                    <option>This Month</option>
                  </select>
                </div>
              </div>
            </div>

            {['Category', 'Price', 'Sort'].map((filterType) => (
              <div key={filterType} style={{ marginBottom: '20px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '6px', 
                  fontSize: '14px',
                  color: '#cbd5e1'
                }}>
                  {filterType}
                </label>
                <select
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    color: '#e2e8f0',
                    fontSize: '14px'
                  }}
                >
                  <option>All</option>
                  {filterType === 'Price' && <option>Anywhere</option>}
                  {filterType === 'Sort' && <option>Soonest</option>}
                </select>
              </div>
            ))}

            <button style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#374151',
              color: '#e2e8f0',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Clear
            </button>
          </div>
        </div>

        {/* Center - Map Area */}
        <div style={{
          flex: 1,
          backgroundColor: '#0f172a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#e5e7eb',
            position: 'relative',
            backgroundImage: `
              linear-gradient(#cbd5e1 1px, transparent 1px),
              linear-gradient(90deg, #cbd5e1 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}>
            {/* Map Pins */}
            <div style={{
              position: 'absolute',
              top: '20%',
              left: '30%',
              width: '30px',
              height: '30px',
              backgroundColor: '#3b82f6',
              borderRadius: '50% 50% 50% 0',
              transform: 'rotate(-45deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transform: 'rotate(45deg)'
              }} />
            </div>
            
            <div style={{
              position: 'absolute',
              top: '40%',
              right: '25%',
              width: '30px',
              height: '30px',
              backgroundColor: '#3b82f6',
              borderRadius: '50% 50% 50% 0',
              transform: 'rotate(-45deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transform: 'rotate(45deg)'
              }} />
            </div>

            <div style={{
              position: 'absolute',
              top: '60%',
              left: '45%',
              width: '30px',
              height: '30px',
              backgroundColor: '#3b82f6',
              borderRadius: '50% 50% 50% 0',
              transform: 'rotate(-45deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transform: 'rotate(45deg)'
              }} />
            </div>

            <div style={{
              position: 'absolute',
              bottom: '20%',
              right: '35%',
              width: '30px',
              height: '30px',
              backgroundColor: '#3b82f6',
              borderRadius: '50% 50% 50% 0',
              transform: 'rotate(-45deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transform: 'rotate(45deg)'
              }} />
            </div>

            {/* Search This Area Button */}
            <div style={{
              position: 'absolute',
              top: '20px',
              right: '20px'
            }}>
              <button style={{
                padding: '8px 16px',
                backgroundColor: '#1e293b',
                color: '#e2e8f0',
                border: '1px solid #334155',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'pointer'
              }}>
                Search this area
              </button>
            </div>

            {/* Interactive Map Text */}
            <div style={{
              position: 'absolute',
              bottom: '40%',
              left: '50%',
              transform: 'translateX(-50%)',
              textAlign: 'center',
              color: '#6b7280'
            }}>
              <MapPin size={48} style={{ marginBottom: '8px' }} />
              <p style={{ margin: 0, fontSize: '16px' }}>Interactive Map</p>
              <p style={{ margin: 0, fontSize: '14px' }}>Event locations would be displayed here</p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Events List */}
        <div style={{
          width: '400px',
          backgroundColor: '#1e293b',
          padding: '24px',
          borderLeft: '1px solid #334155',
          overflowY: 'auto'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px'
          }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              margin: 0,
              color: '#f8fafc'
            }}>
              {events.length} events found
            </h3>
          </div>

          {/* Events List */}
          <div>
            {events.map((event) => (
              <div key={event.id} style={{
                backgroundColor: '#334155',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '16px',
                transition: 'transform 0.2s ease'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '16px',
                  marginBottom: '12px'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#475569',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px'
                  }}>
                    {event.image}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '4px'
                    }}>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        margin: 0,
                        color: '#f8fafc'
                      }}>
                        {event.title}
                      </h4>
                      {event.category === 'NEW' && (
                        <span style={{
                          backgroundColor: '#3b82f6',
                          color: 'white',
                          fontSize: '10px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontWeight: '500'
                        }}>
                          NEW
                        </span>
                      )}
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginBottom: '4px'
                    }}>
                      <Calendar size={14} style={{ color: '#94a3b8' }} />
                      <span style={{ 
                        fontSize: '14px', 
                        color: '#94a3b8' 
                      }}>
                        {event.date}
                      </span>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginBottom: '12px'
                    }}>
                      <MapPin size={14} style={{ color: '#94a3b8' }} />
                      <span style={{ 
                        fontSize: '14px', 
                        color: '#94a3b8' 
                      }}>
                        {event.location}
                      </span>
                    </div>

                    <div style={{
                      display: 'inline-block',
                      backgroundColor: event.price === 'Free' ? '#10b981' : '#f59e0b',
                      color: 'white',
                      fontSize: '12px',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontWeight: '500',
                      marginBottom: '12px'
                    }}>
                      {event.price}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{
                  display: 'flex',
                  gap: '8px'
                }}>
                  <button style={{
                    flex: 1,
                    padding: '8px 12px',
                    backgroundColor: 'transparent',
                    color: '#94a3b8',
                    border: '1px solid #475569',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}>
                    <Heart size={14} />
                    Save
                  </button>
                  
                  <button style={{
                    flex: 1,
                    padding: '8px 12px',
                    backgroundColor: 'transparent',
                    color: '#94a3b8',
                    border: '1px solid #475569',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}>
                    <Share size={14} />
                    Share
                  </button>
                  
                  <button style={{
                    flex: 1,
                    padding: '8px 12px',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}>
                    <Navigation size={14} />
                    Directions
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More and Favorites */}
          <div style={{
            display: 'flex',
            gap: '12px',
            marginTop: '20px'
          }}>
            <button style={{
              flex: 1,
              padding: '12px',
              backgroundColor: 'transparent',
              color: '#94a3b8',
              border: '1px solid #475569',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Load more
            </button>
            
            <button style={{
              flex: 1,
              padding: '12px',
              backgroundColor: 'transparent',
              color: '#94a3b8',
              border: '1px solid #475569',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px'
            }}>
              <Heart size={14} />
              Favorites
            </button>
          </div>

          {/* Bottom tabs */}
          <div style={{
            display: 'flex',
            marginTop: '24px',
            borderTop: '1px solid #475569',
            paddingTop: '16px'
          }}>
            <button style={{
              flex: 1,
              padding: '8px',
              backgroundColor: 'transparent',
              color: '#3b82f6',
              border: 'none',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              All
            </button>
            <button style={{
              flex: 1,
              padding: '8px',
              backgroundColor: 'transparent',
              color: '#94a3b8',
              border: 'none',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Favorites
            </button>
          </div>

          <div style={{
            textAlign: 'center',
            marginTop: '16px',
            color: '#64748b',
            fontSize: '14px'
          }}>
            2024
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventFinderDashboard;
