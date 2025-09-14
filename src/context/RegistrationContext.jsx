import React, { createContext, useState, useContext } from "react";

const RegistrationContext = createContext();

export const RegistrationProvider = ({ children }) => {
  const [registeredEvents, setRegisteredEvents] = useState([]);

  const addEvent = (event) => {
    // prevent duplicate registration
    if (!registeredEvents.find(e => e.id === event.id)) {
      setRegisteredEvents([...registeredEvents, event]);
    }
  };

  const clearEvents = () => setRegisteredEvents([]);

  return (
    <RegistrationContext.Provider value={{ registeredEvents, addEvent, clearEvents }}>
      {children}
    </RegistrationContext.Provider>
  );
};

export const useRegistration = () => useContext(RegistrationContext);
