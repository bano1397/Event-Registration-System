// src/services/eventService.js - Complete version with all functions
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query,
  orderBy,
  where,
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

const EVENTS_COLLECTION = 'events';

// Create new event
export const createEvent = async (eventData) => {
  try {
    const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
      ...eventData,
      timestamp: serverTimestamp(),
      createdAt: serverTimestamp(),
      status: 'active'
    });
    
    return {
      success: true,
      data: { id: docRef.id, ...eventData }
    };
  } catch (error) {
    console.error('Error creating event:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get all events
export const getAllEvents = async () => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const events = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      // Convert Firestore timestamps to readable dates
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
    
    return {
      success: true,
      data: events
    };
  } catch (error) {
    console.error('Error getting events:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get single event by ID - THIS WAS MISSING
export const getEventById = async (eventId) => {
  try {
    if (!eventId) {
      return {
        success: false,
        error: 'Event ID is required'
      };
    }

    const docRef = doc(db, EVENTS_COLLECTION, eventId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const eventData = docSnap.data();
      return {
        success: true,
        data: { 
          id: docSnap.id, 
          ...eventData,
          // Convert Firestore timestamps to readable dates
          createdAt: eventData.createdAt?.toDate?.() || new Date(),
          timestamp: eventData.timestamp?.toDate?.() || new Date()
        }
      };
    } else {
      return {
        success: false,
        error: 'Event not found'
      };
    }
  } catch (error) {
    console.error('Error getting event:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Update event
export const updateEvent = async (eventId, eventData) => {
  try {
    if (!eventId) {
      return {
        success: false,
        error: 'Event ID is required'
      };
    }

    const docRef = doc(db, EVENTS_COLLECTION, eventId);
    await updateDoc(docRef, {
      ...eventData,
      updatedAt: serverTimestamp()
    });
    
    return {
      success: true,
      data: { id: eventId, ...eventData }
    };
  } catch (error) {
    console.error('Error updating event:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Delete event
export const deleteEvent = async (eventId) => {
  try {
    if (!eventId) {
      return {
        success: false,
        error: 'Event ID is required'
      };
    }

    const docRef = doc(db, EVENTS_COLLECTION, eventId);
    await deleteDoc(docRef);
    
    return { 
      success: true,
      message: 'Event deleted successfully'
    };
  } catch (error) {
    console.error('Error deleting event:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get active events (status = 'active')
export const getActiveEvents = async () => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const events = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
    
    return {
      success: true,
      data: events
    };
  } catch (error) {
    console.error('Error getting active events:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Listen to events in real-time
export const listenToEvents = (callback) => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const events = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date(),
        timestamp: doc.data().timestamp?.toDate?.() || new Date()
      }));
      
      callback({
        success: true,
        data: events
      });
    }, (error) => {
      console.error('Error listening to events:', error);
      callback({
        success: false,
        error: error.message
      });
    });

    return unsubscribe;
  } catch (error) {
    console.error('Error setting up events listener:', error);
    callback({
      success: false,
      error: error.message
    });
    return null;
  }
};

// Get events by date range
export const getEventsByDateRange = async (startDate, endDate) => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'asc')
    );
    
    const querySnapshot = await getDocs(q);
    const events = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
    
    return {
      success: true,
      data: events
    };
  } catch (error) {
    console.error('Error getting events by date range:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// const eventsCollection = collection(db, "events");

// export const getEvents = async () => {
//   const snapshot = await getDocs(eventsCollection);
//   return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
// };

// Search events by title or description
export const searchEvents = async (searchTerm) => {
  try {
    // Note: This is a basic search. For better search, consider using Algolia or similar
    const querySnapshot = await getDocs(collection(db, EVENTS_COLLECTION));
    const allEvents = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
    
    const searchResults = allEvents.filter(event => 
      event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return {
      success: true,
      data: searchResults
    };
  } catch (error) {
    console.error('Error searching events:', error);
    return {
      success: false,
      error: error.message
    };
  }
};