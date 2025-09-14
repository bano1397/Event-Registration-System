import React from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react"; // optional icons (install lucide-react)

const EventCard = ({ event, onRegister }) => {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden bg-white hover:shadow-2xl transition-shadow duration-300 mb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
        <h2 className="text-xl font-bold">{event.title}</h2>
        <p className="text-sm opacity-90">{event.category}</p>
      </div>

      {/* Body */}
      <div className="p-5 space-y-3">
        <p className="text-gray-700">{event.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span><strong>Date:</strong> {event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-600" />
            <span><strong>Time:</strong> {event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-600" />
            <span><strong>Location:</strong> {event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-green-600" />
            <span><strong>Max Participants:</strong> {event.maxParticipants}</span>
          </div>
        </div>

        {event.requirements && (
          <p className="text-sm text-gray-500"><strong>Requirements:</strong> {event.requirements}</p>
        )}
      </div>

      {/* Footer */}
      {onRegister && (
        <div className="p-4 border-t bg-gray-50 flex justify-end">
          <button
            className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            onClick={() => onRegister(event.id)}
          >
            Register Now
          </button>
        </div>
      )}
    </div>
  );
};

export default EventCard;
