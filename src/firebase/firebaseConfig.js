import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

/**
 * Firebase configuration loaded strictly from Vite environment variables.
 * Never hardcode API secrets or private credentials in source code.
 */
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY || '';
const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '';
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || '';
const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '';
const messagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '';
const appId = import.meta.env.VITE_FIREBASE_APP_ID || '';
const measurementId = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '';

export const isFirebaseConfigured = Boolean(
  apiKey &&
    projectId &&
    appId &&
    !apiKey.includes('your_firebase') &&
    !projectId.includes('your_project')
);

const firebaseConfig = {
  apiKey: apiKey || 'AIzaSyPlaceholderKeyForLocalPreviewOnly',
  authDomain: authDomain || 'omkar-fitness.firebaseapp.com',
  projectId: projectId || 'omkar-fitness',
  storageBucket: storageBucket || 'omkar-fitness.firebasestorage.app',
  messagingSenderId: messagingSenderId || '000000000000',
  appId: appId || '1:000000000000:web:0000000000000000',
  ...(measurementId ? { measurementId } : {}),
};

// Initialize Firebase app singleton
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
