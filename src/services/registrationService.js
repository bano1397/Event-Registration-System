// src/services/registrationService.js
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  query, 
  orderBy, 
  where,
  onSnapshot,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { db } from './firebase';

const REGISTRATIONS_COLLECTION = 'registrations';
const EVENTS_COLLECTION = 'events';

// Submit new registration
export const submitRegistration = async (registrationData) => {
  try {
    // Create registration record
    const registration = {
      ...registrationData,
      status: 'pending',
      registrationId: generateRegistrationId(),
      timestamp: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, REGISTRATIONS_COLLECTION), registration);
    
    // Update event registered count
    if (registrationData.eventId) {
      const eventRef = doc(db, EVENTS_COLLECTION, registrationData.eventId);
      await updateDoc(eventRef, {
        registeredCount: increment(1)
      });
    }
    
    return {
      success: true,
      data: {
        registrationId: registration.registrationId,
        id: docRef.id
      }
    };
  } catch (error) {
    console.error('Error submitting registration:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get all registrations
export const getAllRegistrations = async () => {
  try {
    const q = query(
      collection(db, REGISTRATIONS_COLLECTION), 
      orderBy('timestamp', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const registrations = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      registrations.push({
        id: doc.id,
        ...data,
        // Convert Firestore timestamp to JavaScript Date
        timestamp: data.timestamp?.toDate?.() || data.timestamp
      });
    });
    
    return {
      success: true,
      data: registrations
    };
  } catch (error) {
    console.error('Error fetching registrations:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Listen to registrations (real-time)
export const listenToRegistrations = (callback) => {
  try {
    const q = query(
      collection(db, REGISTRATIONS_COLLECTION), 
      orderBy('timestamp', 'desc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const registrations = [];
      
      snapshot.forEach((doc) => {
        const data = doc.data();
        registrations.push({
          id: doc.id,
          ...data,
          // Convert Firestore timestamp to JavaScript Date
          timestamp: data.timestamp?.toDate?.() || data.timestamp
        });
      });
      
      callback({
        success: true,
        data: registrations
      });
    }, (error) => {
      console.error('Registrations listener error:', error);
      callback({
        success: false,
        error: error.message
      });
    });
    
    return unsubscribe;
  } catch (error) {
    console.error('Error setting up registrations listener:', error);
    return null;
  }
};

// Update registration status
export const updateRegistrationStatus = async (registrationId, newStatus) => {
  try {
    const docRef = doc(db, REGISTRATIONS_COLLECTION, registrationId);
    await updateDoc(docRef, {
      status: newStatus,
      updatedAt: serverTimestamp()
    });
    
    return {
      success: true,
      message: `Registration ${newStatus} successfully!`
    };
  } catch (error) {
    console.error('Error updating registration status:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get registrations by event
export const getRegistrationsByEvent = async (eventId) => {
  try {
    const q = query(
      collection(db, REGISTRATIONS_COLLECTION), 
      where('eventId', '==', eventId),
      orderBy('timestamp', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const registrations = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      registrations.push({
        id: doc.id,
        ...data,
        timestamp: data.timestamp?.toDate?.() || data.timestamp
      });
    });
    
    return {
      success: true,
      data: registrations
    };
  } catch (error) {
    console.error('Error fetching event registrations:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Get registration by ID
export const getRegistrationById = async (registrationId) => {
  try {
    const docRef = doc(db, REGISTRATIONS_COLLECTION, registrationId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        success: true,
        data: {
          id: docSnap.id,
          ...data,
          timestamp: data.timestamp?.toDate?.() || data.timestamp
        }
      };
    } else {
      return {
        success: false,
        error: 'Registration not found'
      };
    }
  } catch (error) {
    console.error('Error fetching registration:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Generate unique registration ID
const generateRegistrationId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `REG-${timestamp}-${random}`;
};

// Get registration stats
export const getRegistrationStats = async () => {
  try {
    const registrations = await getAllRegistrations();
    
    if (!registrations.success) {
      throw new Error(registrations.error);
    }
    
    const data = registrations.data;
    const stats = {
      total: data.length,
      confirmed: data.filter(r => r.status === 'confirmed').length,
      pending: data.filter(r => r.status === 'pending').length,
      recent: data.slice(0, 5) // Last 5 registrations
    };
    
    return {
      success: true,
      data: stats
    };
  } catch (error) {
    console.error('Error calculating registration stats:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Check if email is already registered for an event
export const checkExistingRegistration = async (email, eventId) => {
  try {
    const q = query(
      collection(db, REGISTRATIONS_COLLECTION),
      where('email', '==', email.toLowerCase()),
      where('eventId', '==', eventId)
    );
    
    const querySnapshot = await getDocs(q);
    
    return {
      success: true,
      exists: !querySnapshot.empty,
      data: querySnapshot.empty ? null : {
        id: querySnapshot.docs[0].id,
        ...querySnapshot.docs[0].data()
      }
    };
  } catch (error) {
    console.error('Error checking existing registration:', error);
    return {
      success: false,
      error: error.message
    };
  }
};