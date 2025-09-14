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

  if (loading) return <div className="text-center py-8">Loading events...</div>;
  if (!events.length) return <div className="text-center py-8">No events found.</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Upcoming Events</h2>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {events.map((ev) => <EventCard key={ev.id} event={ev} />)}
      </div>
    </div>
  );
}
