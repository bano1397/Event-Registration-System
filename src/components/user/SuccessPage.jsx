import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const event = location.state?.event; // 👈 event passed from navigate

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">No event data found</h1>
        <button
          className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
          onClick={() => navigate("/events")}
        >
          Back to Events
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 p-6">
      {/* Success Banner */}
      <div className="text-center mb-8 animate-bounce">
        <span className="text-6xl">🎉</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4">
          Registration Successful!
        </h1>
        <p className="text-gray-600 mt-2">You’re all set for this amazing event 🚀</p>
      </div>

      {/* Event Card */}
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden transform transition-all hover:shadow-2xl animate-[fadeIn_0.8s_ease-out]">
        <div className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-500 p-5 text-white">
          <h2 className="text-xl md:text-2xl font-bold">{event.title}</h2>
          <p className="text-sm opacity-90">{event.category || "Special Event"}</p>
        </div>
        <div className="p-6 space-y-3 text-gray-700">
          <p>{event.description}</p>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
        </div>
      </div>

      {/* Back Button */}
      <button
        className="mt-8 px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:opacity-90 hover:shadow-lg transition-all"
        onClick={() => navigate("/events")}
      >
        Back to Events
      </button>
    </div>
  );
};

export default SuccessPage;
