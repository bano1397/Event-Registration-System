// src/services/registrationService.js
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  serverTimestamp,
  onSnapshot,
  doc,
  updateDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { getEventById } from './eventService';

const REGISTRATIONS_COLLECTION = 'registrations';

// ✅ Create new registration
export const createRegistration = async (registrationData) => {
  try {
    const { eventId, userId, name, email, phone } = registrationData;

    if (!eventId || !userId) {
      return { success: false, error: 'Event ID and User ID are required' };
    }

    // Step 1: Validate event
    const eventResponse = await getEventById(eventId);
    if (!eventResponse.success) {
      return { success: false, error: 'Event does not exist' };
    }

    const eventData = eventResponse.data;

    // Step 2: Ensure event is admin-created
    if (!eventData.createdBy) {
      return { success: false, error: 'This event is not valid for registration' };
    }

    // Step 3: Ensure event is active
    if (eventData.status !== 'active') {
      return { success: false, error: 'This event is not active anymore' };
    }

    // Step 4: Save registration
    const docRef = await addDoc(collection(db, REGISTRATIONS_COLLECTION), {
      eventId,
      userId,
      name,
      email,
      phone,
      status: 'pending', // default
      eventTitle: eventData.title || 'Untitled Event',
      timestamp: serverTimestamp()
    });

    return { success: true, data: { id: docRef.id, ...registrationData } };
  } catch (error) {
    console.error('Error creating registration:', error);
    return { success: false, error: error.message };
  }
};

// ✅ Real-time listener
export const listenToRegistrations = (callback, eventId = null) => {
  try {
    let q = collection(db, REGISTRATIONS_COLLECTION);

    if (eventId) {
      q = query(q, where('eventId', '==', eventId));
    }

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const registrations = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate?.() || new Date(),
        }));

        callback({ success: true, data: registrations });
      },
      (error) => {
        console.error('Error listening to registrations:', error);
        callback({ success: false, error: error.message });
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error('Error setting up registrations listener:', error);
    return null;
  }
};

// ✅ Update registration status
export const updateRegistrationStatus = async (registrationId, newStatus) => {
  try {
    const registrationRef = doc(db, REGISTRATIONS_COLLECTION, registrationId);
    await updateDoc(registrationRef, { status: newStatus });

    return { success: true };
  } catch (error) {
    console.error('Error updating registration status:', error);
    return { success: false, error: error.message };
  }
};

// ✅ Get registrations by event
export const getRegistrationsByEvent = async (eventId) => {
  try {
    const q = query(
      collection(db, REGISTRATIONS_COLLECTION),
      where('eventId', '==', eventId)
    );
    const querySnapshot = await getDocs(q);

    const registrations = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date(),
    }));

    return { success: true, data: registrations };
  } catch (error) {
    console.error('Error getting registrations:', error);
    return { success: false, error: error.message };
  }
};

// ✅ Get registrations by user
export const getRegistrationsByUser = async (userId) => {
  try {
    const q = query(
      collection(db, REGISTRATIONS_COLLECTION),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);

    const registrations = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date(),
    }));

    return { success: true, data: registrations };
  } catch (error) {
    console.error('Error getting user registrations:', error);
    return { success: false, error: error.message };
  }
};
