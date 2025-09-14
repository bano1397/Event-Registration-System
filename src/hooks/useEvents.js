// src/hooks/useEvents.js
import { useState, useEffect } from "react";
import { getActiveEvents } from "../services/eventService";

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      const result = await getActiveEvents();
      if (result.success) {
        setEvents(result.data); // <-- full event object
      } else {
        setError(result.error);
      }
      setLoading(false);
    };

    fetchEvents();
  }, []);

  return { events, loading, error };
}
