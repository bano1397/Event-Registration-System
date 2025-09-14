// src/pages/admin/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { adminSignOut, getAdminData } from "../../services/adminAuthService";
import { getAllEvents, createEvent, updateEvent, deleteEvent } from "../../services/eventService";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import ErrorMessage from "../../components/common/ErrorMessage";
import SuccessMessage from "../../components/common/SuccessMessage";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("events");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  // Admin data
  const adminData = getAdminData();

  // Event form state
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    maxParticipants: "",
    category: "Workshop",
    requirements: "",
  });

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    const adminToken = localStorage.getItem("adminToken");

    if (userRole !== "admin" || !adminToken) {
      navigate("/admin/login");
      return;
    }

    loadEvents();
  }, [navigate]);

  const loadEvents = async () => {
    setLoading(true);
    try {
      const result = await getAllEvents();
      if (result.success) {
        setEvents(result.data);
      } else {
        setError("Failed to load events: " + result.error);
      }
    } catch (err) {
      setError("Failed to load events");
      console.error("Load events error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const result = await adminSignOut();
    if (result.success) {
      navigate("/admin/login");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEventForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateEventForm = () => {
    if (!eventForm.title.trim()) return "Event title is required";
    if (!eventForm.description.trim()) return "Description is required";
    if (!eventForm.date) return "Event date is required";
    if (!eventForm.time) return "Event time is required";
    if (!eventForm.location.trim()) return "Location is required";
    if (!eventForm.maxParticipants || eventForm.maxParticipants < 1)
      return "Valid participant limit is required";
    return null;
  };

  const handleCreateEvent = async () => {
    const validationError = validateEventForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const eventData = {
        ...eventForm,
        maxParticipants: parseInt(eventForm.maxParticipants),
        status: "active",
      };

      const result = await createEvent(eventData);

      if (result.success) {
        setSuccess("Event created successfully!");
        resetForm();
        setShowEventForm(false);
        loadEvents();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Failed to create event");
      }
    } catch (err) {
      setError("Failed to create event");
      console.error("Create event error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setEventForm({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      maxParticipants: event.maxParticipants.toString(),
      category: event.category || "Workshop",
      requirements: event.requirements || "",
    });
    setShowEventForm(true);
  };

  const handleUpdateEvent = async () => {
    const validationError = validateEventForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const eventData = {
        ...eventForm,
        maxParticipants: parseInt(eventForm.maxParticipants),
      };

      const result = await updateEvent(editingEvent.id, eventData);

      if (result.success) {
        setSuccess("Event updated successfully!");
        resetForm();
        setShowEventForm(false);
        setEditingEvent(null);
        loadEvents();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Failed to update event");
      }
    } catch (err) {
      setError("Failed to update event");
      console.error("Update event error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId, eventTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) return;

    setLoading(true);
    try {
      const result = await deleteEvent(eventId);
      if (result.success) {
        setSuccess("Event deleted successfully!");
        loadEvents();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Failed to delete event");
      }
    } catch (err) {
      setError("Failed to delete event");
      console.error("Delete event error:", err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEventForm({
      title: "",
      description: "",
      date: "",
      time: "",
      location: "",
      maxParticipants: "",
      category: "Workshop",
      requirements: "",
    });
    setEditingEvent(null);
    setError("");
  };

  const handleCancelForm = () => {
    resetForm();
    setShowEventForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-white">✨ Admin Dashboard</h1>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
                <div className="w-8 h-8 bg-indigo-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {adminData?.displayName?.charAt(0) || "A"}
                  </span>
                </div>
                <span className="text-sm text-white">{adminData?.displayName || "Admin"}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-2 bg-white text-indigo-600 rounded-lg shadow hover:bg-gray-100 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <motion.div
        className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Alerts */}
        {success && <SuccessMessage message={success} onClose={() => setSuccess("")} />}
        {error && <ErrorMessage message={error} onClose={() => setError("")} />}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: "Total Events", value: events.length, color: "from-indigo-500 to-indigo-700" },
            {
              label: "Active Events",
              value: events.filter((e) => e.status === "active").length,
              color: "from-green-500 to-green-700",
            },
            {
              label: "Total Capacity",
              value: events.reduce((sum, e) => sum + (e.maxParticipants || 0), 0),
              color: "from-pink-500 to-pink-700",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className={`p-6 rounded-2xl shadow-lg text-white bg-gradient-to-r ${stat.color}`}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <p className="text-sm opacity-80">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Events Section */}
        <motion.div
          className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-indigo-700">📅 Event Management</h2>
            <button
              onClick={() => setShowEventForm(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
            >
              + Create Event
              </button>
            </div>
          {/* </div> */}

          {/* Event Form */}
          {showEventForm && (
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-md font-medium mb-4">
                {editingEvent ? 'Edit Event' : 'Create New Event'}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={eventForm.title}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Event title"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    name="category"
                    value={eventForm.category}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    disabled={loading}
                  >
                    <option value="Workshop">Workshop</option>
                    <option value="Bootcamp">Bootcamp</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Conference">Conference</option>
                    <option value="Competition">Competition</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={eventForm.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={eventForm.time}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={eventForm.location}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Event location"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Participants *</label>
                  <input
                    type="number"
                    name="maxParticipants"
                    value={eventForm.maxParticipants}
                    onChange={handleInputChange}
                    min="1"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="50"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  name="description"
                  value={eventForm.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Describe your event..."
                  disabled={loading}
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={editingEvent ? handleUpdateEvent : handleCreateEvent}
                  disabled={loading}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Saving...' : (editingEvent ? 'Update Event' : 'Create Event')}
                </button>
                <button
                  onClick={handleCancelForm}
                  disabled={loading}
                  className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 disabled:opacity-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Events List */}
          <div className="px-6 py-4">
            {loading && !showEventForm ? (
              <div className="text-center py-8">
                <LoadingSpinner />
                <p className="mt-2 text-gray-600">Loading events...</p>
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h28a2 2 0 012 2v4m-10 9v10m-4-10v10m-4-10v10" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No events yet</h3>
                <p className="text-gray-600 mb-4">Create your first event to get started</p>
                <button
                  onClick={() => setShowEventForm(true)}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Create Event
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {events.map((event) => (
                  <div key={event.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                        event.category === 'Workshop' ? 'bg-blue-100 text-blue-800' :
                        event.category === 'Bootcamp' ? 'bg-green-100 text-green-800' :
                        event.category === 'Seminar' ? 'bg-yellow-100 text-yellow-800' :
                        event.category === 'Conference' ? 'bg-purple-100 text-purple-800' :
                        'bg-pink-100 text-pink-800'
                      }`}>
                        {event.category || 'Workshop'}
                      </span>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEditEvent(event)}
                          className="p-1 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                          disabled={loading}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDeleteEvent(event.id, event.title)}
                          className="p-1 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          disabled={loading}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{event.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v8m6-8v8" />
                        </svg>
                        <span>{event.date} at {event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="truncate">{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                        </svg>
                        <span>Max: {event.maxParticipants} participants</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-gray-100">
                      <div className="flex justify-between items-center text-sm">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Active
                        </span>
                        <span className="text-gray-500 text-xs">
                          {new Date(event.createdAt || Date.now()).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;