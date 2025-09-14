// src/pages/EventsList.jsx
import React, { useEffect, useState } from "react";
import { fetchEvents } from "../../services/eventService";
import EventCard from "./EventCard";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const list = await fetchEvents();
        setEvents(list);
      } catch (err) {
        console.error(err);
        alert("Failed to load events.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading)
    return (
      <div className="text-center py-12 text-lg font-semibold animate-pulse">
        Loading events...
      </div>
    );
  if (!events.length)
    return (
      <div className="text-center py-12 text-lg font-semibold">
        No events found.
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-12 text-center drop-shadow">
          🌟 Upcoming Events 🌟
        </h2>

        {/* Events Grid */}
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev, idx) => (
            <div
              key={ev.id}
              className="animate-fadeInUp"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <EventCard event={ev} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
