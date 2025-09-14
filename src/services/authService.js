// src/services/authService.js - Complete User Authentication Service
import { 
  signInWithEmailAndPassword,
  signInAnonymously as firebaseSignInAnonymously,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth, googleProvider, githubProvider } from './firebase';

// User Login (Anonymous) - For event registration
export const userLogin = async () => {
  try {
    const result = await firebaseSignInAnonymously(auth);
    const user = result.user;

    // Store user session
    localStorage.setItem('userToken', user.uid);
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('isAnonymous', 'true');

    return {
      success: true,
      user: user,
      isAnonymous: true
    };
  } catch (error) {
    console.error('Anonymous sign in error:', error);
    return {
      success: false,
      error: getAuthErrorMessage(error.code)
    };
  }
};

// Google Sign In for Users
export const userGoogleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Store user session
    localStorage.setItem('userToken', user.uid);
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('isAnonymous', 'false');
    localStorage.setItem('userData', JSON.stringify({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL
    }));

    return {
      success: true,
      user: user,
      isAnonymous: false
    };
  } catch (error) {
    console.error('Google sign in error:', error);
    return {
      success: false,
      error: getAuthErrorMessage(error.code)
    };
  }
};

// GitHub Sign In for Users
export const userGitHubSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    const user = result.user;

    // Store user session
    localStorage.setItem('userToken', user.uid);
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('isAnonymous', 'false');
    localStorage.setItem('userData', JSON.stringify({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL
    }));

    return {
      success: true,
      user: user,
      isAnonymous: false
    };
  } catch (error) {
    console.error('GitHub sign in error:', error);
    return {
      success: false,
      error: getAuthErrorMessage(error.code)
    };
  }
};

// Email/Password Sign In for Users
export const userEmailSignIn = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Store user session
    localStorage.setItem('userToken', user.uid);
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('isAnonymous', 'false');
    localStorage.setItem('userData', JSON.stringify({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL
    }));

    return {
      success: true,
      user: user,
      isAnonymous: false
    };
  } catch (error) {
    console.error('Email sign in error:', error);
    return {
      success: false,
      error: getAuthErrorMessage(error.code)
    };
  }
};

// Create User Account with Email/Password
export const createUserAccount = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Store user session
    localStorage.setItem('userToken', user.uid);
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('isAnonymous', 'false');
    localStorage.setItem('userData', JSON.stringify({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL
    }));

    return {
      success: true,
      user: user,
      isAnonymous: false
    };
  } catch (error) {
    console.error('Create account error:', error);
    return {
      success: false,
      error: getAuthErrorMessage(error.code)
    };
  }
};

// Admin Login (Email/Password)
export const adminLogin = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Check if user is admin (you can customize this logic)
    const adminEmails = [
      'admin@example.com',
      'admin@hackathon-9aa20.firebaseapp.com'
    ];

    const isAdmin = adminEmails.includes(user.email?.toLowerCase());

    if (isAdmin) {
      localStorage.setItem('adminToken', user.uid);
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('adminData', JSON.stringify({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL
      }));

      return {
        success: true,
        user: user,
        role: 'admin'
      };
    } else {
      await firebaseSignOut(auth);
      return {
        success: false,
        error: 'Access denied. Admin privileges required.'
      };
    }
  } catch (error) {
    console.error('Admin login error:', error);
    return {
      success: false,
      error: getAuthErrorMessage(error.code)
    };
  }
};

// Logout
export const logout = async () => {
  try {
    await firebaseSignOut(auth);
    
    // Clear all stored session data
    localStorage.removeItem('userToken');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    localStorage.removeItem('adminData');
    localStorage.removeItem('isAnonymous');

    return {
      success: true,
      message: 'Logged out successfully'
    };
  } catch (error) {
    console.error('Logout error:', error);
    return {
      success: false,
      error: 'Failed to logout'
    };
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const userToken = localStorage.getItem('userToken');
  const adminToken = localStorage.getItem('adminToken');
  return !!(userToken || adminToken);
};

// Check if user is admin
export const isAdmin = () => {
  const userRole = localStorage.getItem('userRole');
  const adminToken = localStorage.getItem('adminToken');
  return userRole === 'admin' && adminToken;
};

// Get current user role
export const getUserRole = () => {
  return localStorage.getItem('userRole') || null;
};

// Get current user data
export const getCurrentUser = () => {
  const userData = localStorage.getItem('userData');
  const adminData = localStorage.getItem('adminData');
  
  if (adminData) {
    return JSON.parse(adminData);
  }
  
  if (userData) {
    return JSON.parse(userData);
  }
  
  return null;
};

// Check if current user is anonymous
export const isAnonymousUser = () => {
  return localStorage.getItem('isAnonymous') === 'true';
};

// Listen to authentication state changes
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, (user) => {
    callback(user);
  });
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
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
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