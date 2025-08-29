import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Clock, DollarSign, Image, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreateEvent = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    address: '',
    category: 'Technology',
    maxAttendees: '',
    price: '0',
    isPaid: false,
    image: null,
    tags: '',
    requirements: '',
    contactEmail: '',
    contactPhone: ''
  });

  const [errors, setErrors] = useState({});

  const categories = [
    'Technology', 'Arts', 'Music', 'Food', 'Sports', 'Business',
    'Education', 'Health', 'Community', 'Entertainment', 'Other'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Event title is required';
    if (!formData.description.trim()) newErrors.description = 'Event description is required';
    if (!formData.date) newErrors.date = 'Event date is required';
    if (!formData.time) newErrors.time = 'Event time is required';
    if (!formData.location.trim()) newErrors.location = 'Event location is required';
    if (!formData.address.trim()) newErrors.address = 'Event address is required';
    if (!formData.maxAttendees || formData.maxAttendees <= 0) {
      newErrors.maxAttendees = 'Valid maximum attendees count is required';
    }
    if (!formData.contactEmail.trim()) newErrors.contactEmail = 'Contact email is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Here you would typically send the data to your backend
    console.log('Event created:', formData);
    
    // Show success message (you could use a toast library)
    alert('Event created successfully!');
    
    // Navigate back to dashboard
    navigate('/event-creator');
  };

  const handleSaveDraft = () => {
    // Save as draft without full validation
    console.log('Event saved as draft:', formData);
    alert('Event saved as draft!');
    navigate('/event-creator');
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/event-creator')}
              className="p-2 text-gray-400 hover:text-white"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-white">Create New Event</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div className="card">
              <h2 className="text-xl font-semibold text-white mb-6">Basic Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="label">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`input ${errors.title ? 'border-red-500' : ''}`}
                    placeholder="Enter event title"
                  />
                  {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="label">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className={`input ${errors.description ? 'border-red-500' : ''}`}
                    placeholder="Describe your event..."
                  />
                  {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
                </div>

                <div>
                  <label className="label">
                    <Calendar size={16} className="inline mr-2" />
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={`input ${errors.date ? 'border-red-500' : ''}`}
                  />
                  {errors.date && <p className="text-red-400 text-sm mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label className="label">
                    <Clock size={16} className="inline mr-2" />
                    Time *
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`input ${errors.time ? 'border-red-500' : ''}`}
                  />
                  {errors.time && <p className="text-red-400 text-sm mt-1">{errors.time}</p>}
                </div>

                <div>
                  <label className="label">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="input"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">
                    <Users size={16} className="inline mr-2" />
                    Max Attendees *
                  </label>
                  <input
                    type="number"
                    name="maxAttendees"
                    value={formData.maxAttendees}
                    onChange={handleChange}
                    className={`input ${errors.maxAttendees ? 'border-red-500' : ''}`}
                    placeholder="100"
                    min="1"
                  />
                  {errors.maxAttendees && <p className="text-red-400 text-sm mt-1">{errors.maxAttendees}</p>}
                </div>
              </div>
            </div>

            {/* Location Information */}
            <div className="card">
              <h2 className="text-xl font-semibold text-white mb-6">Location</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">
                    <MapPin size={16} className="inline mr-2" />
                    Venue Name *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className={`input ${errors.location ? 'border-red-500' : ''}`}
                    placeholder="Convention Center, Park, etc."
                  />
                  {errors.location && <p className="text-red-400 text-sm mt-1">{errors.location}</p>}
                </div>

                <div>
                  <label className="label">
                    Full Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`input ${errors.address ? 'border-red-500' : ''}`}
                    placeholder="123 Main St, City, State, ZIP"
                  />
                  {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="card">
              <h2 className="text-xl font-semibold text-white mb-6">Pricing</h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    name="isPaid"
                    checked={formData.isPaid}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded"
                  />
                  <label className="text-white">This is a paid event</label>
                </div>

                {formData.isPaid && (
                  <div>
                    <label className="label">
                      <DollarSign size={16} className="inline mr-2" />
                      Ticket Price
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      className="input"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Additional Information */}
            <div className="card">
              <h2 className="text-xl font-semibold text-white mb-6">Additional Information</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="label">
                    <Image size={16} className="inline mr-2" />
                    Event Image
                  </label>
                  <input
                    type="file"
                    onChange={handleImageChange}
                    accept="image/*"
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Tags (comma-separated)</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    className="input"
                    placeholder="networking, tech, professional"
                  />
                </div>

                <div>
                  <label className="label">Requirements/Prerequisites</label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    rows={3}
                    className="input"
                    placeholder="Any special requirements for attendees..."
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="card">
              <h2 className="text-xl font-semibold text-white mb-6">Contact Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Contact Email *</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    className={`input ${errors.contactEmail ? 'border-red-500' : ''}`}
                    placeholder="contact@example.com"
                  />
                  {errors.contactEmail && <p className="text-red-400 text-sm mt-1">{errors.contactEmail}</p>}
                </div>

                <div>
                  <label className="label">Contact Phone</label>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    className="input"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="btn btn-secondary"
              >
                <Save size={16} />
                Save as Draft
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                <Calendar size={16} />
                Publish Event
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
