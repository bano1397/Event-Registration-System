// src/components/EventCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { format } from "date-fns";

export default function EventCard({ event }) {
  // event.date may be string or Timestamp — handle simple string safely
  let dateText = event.date;
  try {
    // if date is Firestore Timestamp - convert:
    if (event.date && typeof event.date.toDate === "function") {
      dateText = format(event.date.toDate(), "PPP");
    } else if (typeof event.date === "string") {
      dateText = format(new Date(event.date), "PPP");
    }
  } catch (e) {
    dateText = event.date;
  }

  return (
    <div className="bg-white border rounded shadow-sm p-4 flex flex-col">
      <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
      <p className="text-sm text-gray-500 mb-2">{dateText}</p>
      <p className="text-gray-700 flex-1 mb-4">{event.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{event.location}</span>
        <Link to={`/register/${event.id}`} className="ml-4 bg-blue-600 text-white px-3 py-1 rounded">
          Register
        </Link>
      </div>
    </div>
  );
}
