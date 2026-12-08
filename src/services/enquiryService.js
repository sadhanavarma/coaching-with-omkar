import {
  addDocument,
  getCollectionDocuments,
  updateDocument,
  deleteDocument,
  serverTimestamp,
} from '../firebase/firestoreService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';

const COLLECTION = 'enquiries';

/**
 * Submit a new customer enquiry from the public Contact page
 */
export const submitEnquiry = async (formData) => {
  if (!isFirebaseConfigured) {
    throw new Error(
      'Firebase is not configured yet. Please configure your VITE_FIREBASE_* keys in .env to save enquiries to Firestore.'
    );
  }

  return await addDocument(COLLECTION, {
    fullName: formData.fullName.trim(),
    phone: formData.phone.trim(),
    email: (formData.email || '').trim(),
    fitnessGoal: formData.fitnessGoal.trim(),
    preferredTime: formData.preferredTime.trim(),
    message: formData.message.trim(),
    status: 'New',
    isRead: false,
    viewedAt: null,
    adminNotes: '',
    source: 'website_contact_form',
  });
};

/**
 * Fetch all enquiries for Admin Dashboard (newest first)
 */
export const fetchAllEnquiries = async () => {
  if (!isFirebaseConfigured) return [];
  return await getCollectionDocuments(COLLECTION, {
    orderField: 'createdAt',
    direction: 'desc',
  });
};

/**
 * Mark an enquiry as Read and record viewedAt timestamp
 */
export const markEnquiryAsRead = async (enquiryId) => {
  return await updateDocument(COLLECTION, enquiryId, {
    isRead: true,
    viewedAt: serverTimestamp(),
  });
};

/**
 * Toggle Read / Unread state manually
 */
export const toggleEnquiryReadStatus = async (enquiryId, nextIsRead) => {
  return await updateDocument(COLLECTION, enquiryId, {
    isRead: Boolean(nextIsRead),
    ...(nextIsRead ? { viewedAt: serverTimestamp() } : {}),
  });
};

/**
 * Update enquiry workflow status ('New' | 'Contacted' | 'In Progress' | 'Converted' | 'Rejected')
 */
export const updateEnquiryStatus = async (enquiryId, status) => {
  return await updateDocument(COLLECTION, enquiryId, { status });
};

/**
 * Save admin internal notes for an enquiry
 */
export const updateEnquiryNotes = async (enquiryId, adminNotes) => {
  return await updateDocument(COLLECTION, enquiryId, { adminNotes });
};

/**
 * Delete an enquiry document
 */
export const deleteEnquiry = async (enquiryId) => {
  return await deleteDocument(COLLECTION, enquiryId);
};
