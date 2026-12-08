import { getDocumentById, setDocument } from '../firebase/firestoreService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';
import { DEFAULT_SITE_SETTINGS } from '../utils/constants';

const COLLECTION = 'settings';
const DOC_ID = 'site';

/**
 * Fetch website settings merged with clean editable defaults
 */
export const fetchSiteSettings = async () => {
  if (!isFirebaseConfigured) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const doc = await getDocumentById(COLLECTION, DOC_ID);
    if (!doc) return DEFAULT_SITE_SETTINGS;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...doc,
    };
  } catch (error) {
    console.warn('Using default site settings fallback:', error.message);
    return DEFAULT_SITE_SETTINGS;
  }
};

/**
 * Persist updated website settings to Firestore (`settings/site`)
 */
export const saveSiteSettings = async (settingsData) => {
  if (!isFirebaseConfigured) {
    throw new Error(
      'Firebase is not configured yet. Please add VITE_FIREBASE_* variables to .env to save settings.'
    );
  }
  return await setDocument(COLLECTION, DOC_ID, settingsData, true);
};
