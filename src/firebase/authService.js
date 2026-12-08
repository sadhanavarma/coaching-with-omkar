import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from './firebaseConfig';

/**
 * Parse optional allow-listed admin emails from environment variables.
 * Note: True authorization is always enforced server-side in firestore.rules.
 */
const getAllowedAdminEmails = () => {
  const raw = import.meta.env.VITE_ADMIN_EMAILS || import.meta.env.VITE_ADMIN_EMAIL || '';
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
};

export const isAuthorizedAdminEmail = (email) => {
  const allowed = getAllowedAdminEmails();
  if (allowed.length === 0) return true; // Rely on Firebase Auth + Firestore Security Rules
  return allowed.includes((email || '').trim().toLowerCase());
};

/**
 * Translate Firebase Auth error codes into clean human-readable messages
 */
const mapAuthError = (error) => {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email address or password. Please verify your admin credentials.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to Firebase. Please check your internet connection.';
    default:
      return error?.message || 'Authentication failed. Please try again.';
  }
};

/**
 * Sign in admin user with email and password (no public registration)
 */
export const loginAdmin = async (email, password) => {
  if (!isFirebaseConfigured) {
    return {
      user: null,
      error:
        'Firebase credentials are not configured yet. Please add your VITE_FIREBASE_* keys to .env.',
    };
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!isAuthorizedAdminEmail(userCredential.user.email)) {
      await signOut(auth);
      return {
        user: null,
        error: 'This account is not authorized to access the OMKAR FITNESS admin panel.',
      };
    }
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: mapAuthError(error) };
  }
};

/**
 * Sign out currently authenticated admin
 */
export const logoutAdmin = async () => {
  try {
    await signOut(auth);
    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: mapAuthError(error) };
  }
};

/**
 * Send password reset email to admin
 */
export const resetAdminPassword = async (email) => {
  if (!isFirebaseConfigured) {
    return {
      success: false,
      error: 'Firebase is not configured yet. Add your VITE_FIREBASE_* keys to .env first.',
    };
  }

  try {
    await sendPasswordResetEmail(auth, email.trim());
    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: mapAuthError(error) };
  }
};

/**
 * Subscribe to Firebase Authentication state changes
 */
export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback);
};
