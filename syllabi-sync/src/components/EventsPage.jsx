import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Pencil, Trash2, Calendar, Download, ArrowLeft } from 'lucide-react';

export default function EventsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [events, setEvents] = useState(location.state?.events || []);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (event) => {
    setEditingId(event.id);
    setEditForm({ ...event });
  };

  const handleSave = () => {
    setEvents(events.map(e => e.id === editingId ? editForm : e));
    setEditingId(null);
    setEditForm({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const handleExport = (type) => {
    console.log(`Exporting to ${type}...`);
    alert(`Exporting ${events.length} events to ${type} Calendar`);
    // Add your actual export logic here
  };

  const handleBackToUpload = () => {
    navigate('/');
  };

  if (!events || events.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">No events found</h2>
          <button
            onClick={handleBackToUpload}
            className="px-6 py-3 text-white font-semibold rounded-xl hover:scale-105 transition-transform"
            style={{ backgroundColor: '#7C3AED' }}
          >
            Upload Another Syllabus
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4" style={{ backgroundColor: '#FAF9F6' }}>
      <div className="max-w-3xl mx-auto">
        <button
          onClick={handleBackToUpload}
          className="flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Upload Another
        </button>

        <h1 className="text-4xl font-bold text-gray-800 mb-3 text-center">
          Your Syllabus Events
        </h1>
        <p className="text-gray-600 text-center mb-10">
          {events.length} events extracted • Edit or delete as needed
        </p>

        <div className="space-y-4 mb-12">
          {events.sort((a, b) => new Date(a.date) - new Date(b.date)).map(event => (
            <div
              key={event.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {editingId === event.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Event title"
                  />
                  <div className="flex gap-3">
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      value={editForm.time}
                      onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Time"
                    />
                  </div>
                  <input
                    type="text"
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Description"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 text-white font-medium rounded-lg"
                      style={{ backgroundColor: '#7C3AED' }}
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                      <Calendar size={16} />
                      <span className="text-sm">
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">⏰ {event.time}</p>
                    <p className="text-sm text-gray-600">{event.description}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(event)}
                      className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                      title="Edit event"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete event"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Export to Calendar
          </h2>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => handleExport('Google')}
              className="flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-200"
              style={{ backgroundColor: '#4285F4' }}
            >
              <Download size={20} />
              Google Calendar
            </button>
            <button
              onClick={() => handleExport('Outlook')}
              className="flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-200"
              style={{ backgroundColor: '#0078D4' }}
            >
              <Download size={20} />
              Outlook Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}