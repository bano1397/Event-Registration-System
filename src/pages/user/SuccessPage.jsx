// src/pages/user/SuccessPage.jsx
import React from "react";
import { useLocation, Link } from "react-router-dom";

const SuccessPage = () => {
  const { state } = useLocation();
  const { event, user } = state || {};

  if (!event || !user) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold">No registration found</h2>
        <Link to="/user/events" className="text-blue-600 underline">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4 text-green-600">🎉 Registration Successful!</h1>
      <p className="mb-2">You have registered for:</p>
      <h2 className="text-xl font-semibold">{event.title}</h2>
      <p>{event.date} at {event.time}</p>

      <div className="mt-4 border p-4 rounded bg-gray-50">
        <h3 className="font-bold mb-2">Your Details</h3>
        <p><strong>Name:</strong> {user.displayName || "Anonymous"}</p>
        <p><strong>Email:</strong> {user.email || "N/A"}</p>
      </div>

      <Link to="/user/events" className="mt-6 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Back to Events
      </Link>
    </div>
  );
};

export default SuccessPage;
