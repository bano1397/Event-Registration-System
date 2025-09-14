// src/services/adminAuthService.js - Create this file
import { 
  signInWithPopup, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, googleProvider, githubProvider, db } from './firebase';

// Define admin emails - REPLACE WITH YOUR ACTUAL EMAIL
const ADMIN_EMAILS = [
  'fatimaarshad091@gmail.com',
  'banozahid1397@gmail.com',  // Replace with your actual Gmail
  'admin@hackathon-9aa20.firebaseapp.com'
];

// Check if email is authorized admin
const isAuthorizedAdmin = (email) => {
  return ADMIN_EMAILS.includes(email?.toLowerCase()) || 
         email?.endsWith('@yourdomain.com'); // Add your domain if needed
};

// Create or update admin record
const createAdminRecord = async (user) => {
  try {
    const adminRef = doc(db, 'admins', user.uid);
    const adminDoc = await getDoc(adminRef);
    
    const adminData = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || user.email?.split('@')[0],
      photoURL: user.photoURL || null,
      role: 'admin',
      lastLogin: serverTimestamp()
    };

    if (!adminDoc.exists()) {
      adminData.createdAt = serverTimestamp();
    }

    await setDoc(adminRef, adminData, { merge: true });
    return { success: true, adminData };
  } catch (error) {
    console.error('Error creating admin record:', error);
    return { success: false, error: 'Failed to create admin record' };
  }
};

// Store admin session
const storeAdminSession = (user, adminData) => {
  localStorage.setItem('adminToken', user.uid);
  localStorage.setItem('userRole', 'admin');
  localStorage.setItem('adminData', JSON.stringify(adminData));
};

// Google Sign In for Admin
export const adminGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    if (!isAuthorizedAdmin(user.email)) {
      await auth.signOut();
      return { 
        success: false, 
        error: 'Access denied. You are not authorized as an administrator.' 
      };
    }

    const adminResult = await createAdminRecord(user);
    if (adminResult.success) {
      storeAdminSession(user, adminResult.adminData);
      return { success: true, user, adminData: adminResult.adminData };
    }

    return adminResult;
  } catch (error) {
    console.error('Google sign in error:', error);
    return { 
      success: false, 
      error: getAuthErrorMessage(error.code) 
    };
  }
};

// GitHub Sign In for Admin
export const adminGitHubSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;

    if (!isAuthorizedAdmin(user.email)) {
      await auth.signOut();
      return { 
        success: false, 
        error: 'Access denied. You are not authorized as an administrator.' 
      };
    }

    const adminResult = await createAdminRecord(user);
    if (adminResult.success) {
      storeAdminSession(user, adminResult.adminData);
      return { success: true, user, adminData: adminResult.adminData };
    }

    return adminResult;
  } catch (error) {
    console.error('GitHub sign in error:', error);
    return { 
      success: false, 
      error: getAuthErrorMessage(error.code) 
    };
  }
};

// Email/Password Sign In for Admin
export const adminEmailSignIn = async (email, password) => {
  try {
    if (!isAuthorizedAdmin(email)) {
      return { 
        success: false, 
        error: 'Access denied. You are not authorized as an administrator.' 
      };
    }

    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;

    const adminResult = await createAdminRecord(user);
    if (adminResult.success) {
      storeAdminSession(user, adminResult.adminData);
      return { success: true, user, adminData: adminResult.adminData };
    }

    return adminResult;
  } catch (error) {
    console.error('Email sign in error:', error);
    return { 
      success: false, 
      error: getAuthErrorMessage(error.code) 
    };
  }
};

// Check if user is admin
export const isAdmin = () => {
  const userRole = localStorage.getItem('userRole');
  const adminToken = localStorage.getItem('adminToken');
  return userRole === 'admin' && adminToken;
};

// Get admin data
export const getAdminData = () => {
  const adminData = localStorage.getItem('adminData');
  return adminData ? JSON.parse(adminData) : null;
};

// Sign out admin
export const adminSignOut = async () => {
  try {
    await auth.signOut();
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('adminData');
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, error: 'Failed to sign out' };
  }
};

// Get user-friendly error messages
const getAuthErrorMessage = (errorCode) => {
  switch (errorCode) {
    case 'auth/user-not-found':
      return 'No account found with this email address.';
    case 'auth/wrong-password':
      return 'Invalid password. Please try again.';
    case 'auth/invalid-email':
      return 'Invalid email address format.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in was cancelled. Please try again.';
    case 'auth/popup-blocked':
      return 'Pop-up was blocked. Please allow pop-ups for this site.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection.';
    default:
      return 'Authentication failed. Please try again.';
  }
};