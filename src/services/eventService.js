// src/services/eventService.js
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
import { db, auth  } from './firebase';

const EVENTS_COLLECTION = 'events';

/**
 * Create new event (by admin)
 */
// src/services/eventService.js
export const createEvent = async (eventData, adminUid) => {
  try {
    const docRef = await addDoc(collection(db, "events"), {
      ...eventData,
      createdBy: adminUid || "admin",   // ✅ store creator
      status: "active",
      createdAt: serverTimestamp(),
      timestamp: serverTimestamp()
    });

    return {
      success: true,
      data: { id: docRef.id, ...eventData, createdBy: adminUid || "admin" }
    };
  } catch (error) {
    console.error("Error creating event:", error);
    return { success: false, error: error.message };
  }
};


/**
 * Get all events
 */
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
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));
    
    return { success: true, data: events };
  } catch (error) {
    console.error('Error getting events:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get single event by ID
 */
export const getEventById = async (eventId) => {
  try {
    if (!eventId) return { success: false, error: 'Event ID is required' };

    const docRef = doc(db, EVENTS_COLLECTION, eventId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const eventData = docSnap.data();
      return {
        success: true,
        data: { 
          id: docSnap.id, 
          ...eventData,
          createdAt: eventData.createdAt?.toDate?.() || new Date(),
          timestamp: eventData.timestamp?.toDate?.() || new Date()
        }
      };
    } else {
      return { success: false, error: 'Event not found' };
    }
  } catch (error) {
    console.error('Error getting event:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Update event
 */
export const updateEvent = async (eventId, eventData) => {
  try {
    if (!eventId) return { success: false, error: 'Event ID is required' };

    const docRef = doc(db, EVENTS_COLLECTION, eventId);
    await updateDoc(docRef, {
      ...eventData,
      updatedAt: serverTimestamp()
    });
    
    return { success: true, data: { id: eventId, ...eventData } };
  } catch (error) {
    console.error('Error updating event:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Delete event
 */
export const deleteEvent = async (eventId) => {
  try {
    if (!eventId) return { success: false, error: 'Event ID is required' };

    const docRef = doc(db, EVENTS_COLLECTION, eventId);
    await deleteDoc(docRef);
    
    return { success: true, message: 'Event deleted successfully' };
  } catch (error) {
    console.error('Error deleting event:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get active events (created by admins only)
 * ✅ Client-side filter avoids Firestore index errors
 */
// Get active events without index requirement
export const getActiveEvents = async () => {
  try {
    const q = query(
      collection(db, "events"),
      where("status", "==", "active"),
      orderBy("createdAt", "desc")
    );

    const querySnapshot = await getDocs(q);
    const events = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(), // 👈 include ALL fields
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date()
    }));

    return { success: true, data: events };
  } catch (error) {
    console.error("Error getting active events:", error);
    return { success: false, error: error.message };
  }
};




/**
 * Get ALL admin events (regardless of status)
 */
export const getAdminEvents = async () => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      orderBy('createdAt', 'desc')
    );

    const querySnapshot = await getDocs(q);
    const events = querySnapshot.docs
      .map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date(),
        timestamp: doc.data().timestamp?.toDate?.() || new Date()
      }))
      .filter(event => !!event.createdBy);

    return { success: true, data: events };
  } catch (error) {
    console.error('Error getting admin events:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Real-time events listener
 */
export const listenToEvents = (callback) => {
  try {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const events = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate?.() || new Date(),
          timestamp: doc.data().timestamp?.toDate?.() || new Date()
        }));

        callback({ success: true, data: events });
      },
      (error) => {
        console.error('Error listening to events:', error);
        callback({ success: false, error: error.message });
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error('Error setting up events listener:', error);
    callback({ success: false, error: error.message });
    return null;
  }
};

/**
 * Get events by date range
 */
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
    
    return { success: true, data: events };
  } catch (error) {
    console.error('Error getting events by date range:', error);
    return { success: false, error: error.message };
  }
};

export const registerForEvent = async (event, user) => {
  try {
    if (!user?.uid) {
      return { success: false, error: "User not authenticated" };
    }

    const registration = {
      eventId: event.id,
      eventTitle: event.title || "",
      userId: user.uid,
      userName: user.displayName || user.name || "Anonymous",
      userEmail: user.email || "N/A",
      registeredAt: serverTimestamp(), // <-- use serverTimestamp()
    };

    const docRef = await addDoc(collection(db, "registrations"), registration);

    return { success: true, data: { id: docRef.id, ...registration } };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: error.message || String(error) };
  }
};


/**
 * Search events (basic, client-side)
 */
export const searchEvents = async (searchTerm) => {
  try {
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
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.error('Error searching events:', error);
    return { success: false, error: error.message };
  }
};
