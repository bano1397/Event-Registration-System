// src/pages/user/SuccessPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const event = location.state?.event; // 👈 event passed from navigate

  if (!event) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">No event data found</h1>
        <button 
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={() => navigate("/events")}
        >
          Back to Events
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Registration Successful 🎉</h1>
      <div className="border rounded p-4 shadow bg-white">
        <h2 className="text-xl font-bold">{event.title}</h2>
        <p>{event.description}</p>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Time:</strong> {event.time}</p>
        <p><strong>Location:</strong> {event.location}</p>
      </div>

      <button 
        className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
        onClick={() => navigate("/events")}
      >
        Back to Events
      </button>
    </div>
  );
};

export default SuccessPage;
