import React from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

const EventCard = ({ event, onRegister }) => {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 bg-white mb-8 w-full max-w-2xl mx-auto">
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 p-4 sm:p-6 text-white">
        <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold drop-shadow-md">
          {event.title}
        </h2>
        <p className="text-xs sm:text-sm opacity-90">{event.category}</p>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 space-y-4">
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          {event.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-gray-700 text-sm sm:text-base">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-pink-500 flex-shrink-0" />
            <span>
              <strong>Date:</strong> {event.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500 flex-shrink-0" />
            <span>
              <strong>Time:</strong> {event.time}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0" />
            <span>
              <strong>Location:</strong> {event.location}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
            <span>
              <strong>Max Participants:</strong> {event.maxParticipants}
            </span>
          </div>
        </div>

        {event.requirements && (
          <p className="text-xs sm:text-sm text-gray-600 border-l-4 border-purple-400 pl-3 italic">
            <strong>Requirements:</strong> {event.requirements}
          </p>
        )}
      </div>

      {/* Footer */}
      {onRegister && (
        <div className="p-4 sm:p-5 border-t bg-gradient-to-r from-indigo-50 to-purple-50 flex justify-end">
          <button
            className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white text-sm sm:text-base font-semibold rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition-all duration-300"
            onClick={() => onRegister(event.id)}
          >
            Register Now 🚀
          </button>
        </div>
      )}
    </div>
  );
};

export default EventCard;
