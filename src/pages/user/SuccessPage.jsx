import React from "react";
import { useLocation, Link } from "react-router-dom";

const SuccessPage = () => {
  const { state } = useLocation();
  const { event, user } = state || {};

  if (!event || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-gray-100 to-purple-50 text-center p-6">
        <h2 className="text-2xl font-bold text-gray-800">No registration found</h2>
        <Link
          to="/user/events"
          className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-md hover:shadow-lg transition"
        >
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-gray-100 to-purple-50 p-6">
      {/* Celebration Icon */}
      <div className="text-center animate-bounce mb-6">
        <span className="text-6xl">🎉</span>
      </div>

      {/* Success Title */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
        Registration Successful!
      </h1>
      <p className="text-gray-600 mb-8">
        You’ve successfully registered for{" "}
        <span className="font-semibold text-purple-600">{event.title}</span>
      </p>

      {/* Event + User Card */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden transform transition hover:shadow-2xl animate-[fadeIn_0.8s_ease-out]">
        {/* Event Info */}
        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 p-5 text-white">
          <h2 className="text-xl font-bold">{event.title}</h2>
          <p className="text-sm opacity-90">
            {event.date} at {event.time}
          </p>
        </div>

        <div className="p-6 space-y-4 text-gray-700">
          <div>
            <h3 className="font-bold mb-2">👤 Your Details</h3>
            <p><strong>Name:</strong> {user.displayName || "Anonymous"}</p>
            <p><strong>Email:</strong> {user.email || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <Link
        to="/user/events"
        className="mt-8 px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:opacity-90 hover:shadow-lg transition"
      >
        Back to Events
      </Link>
    </div>
  );
};

export default SuccessPage;
