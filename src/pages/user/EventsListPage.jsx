import React from "react";
import { useEvents } from "../../hooks/useEvents";
import EventCard from "../../components/user/EventCard";
import { registerForEvent } from "../../services/eventService";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, userGoogleSignIn } from "../../services/authService";

const EventsListPage = () => {
  const { events, loading, error } = useEvents();
  const navigate = useNavigate();

const handleRegister = async (event) => {
  let user = getCurrentUser(); // returns object from localStorage (your authService)
  // if you store only minimal local data, you may want to use auth.currentUser instead
  if (!user || !user.uid) {
    // prompt Google sign-in (or show login page)
    const res = await userGoogleSignIn();
    if (!res.success) {
      alert("Login failed: " + (res.error || "unknown"));
      return;
    }
    user = res.user;
  }

  const result = await registerForEvent(event, user);
  if (result.success) {
    navigate("/user/success", { state: { event, user } });
  } else {
    alert("Failed to register: " + result.error);
  }
};

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Active Events</h1>
      {events.length > 0 ? (
        events.map((event) => (
          <EventCard key={event.id} event={event} onRegister={() => handleRegister(event)} />
        ))
      ) : (
        <p>No active events available.</p>
      )}
    </div>
  );
};

export default EventsListPage;
