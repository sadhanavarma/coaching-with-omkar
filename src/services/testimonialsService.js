import {
  getCollectionDocuments,
  addDocument,
  updateDocument,
  deleteDocument,
} from '../firebase/firestoreService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';

const COLLECTION = 'testimonials';

/**
 * Fetch published client testimonials dynamically from Firebase.
 * Strictly admin-managed — NEVER creates fake customer reviews.
 */
export const fetchPublicTestimonials = async () => {
  if (!isFirebaseConfigured) return [];
  try {
    const docs = await getCollectionDocuments(COLLECTION, {
      filters: [['isPublished', '==', true]],
      orderField: null,
    });
    return docs.sort((a, b) => {
      const tA = a.createdAt?.seconds || 0;
      const tB = b.createdAt?.seconds || 0;
      return tB - tA;
    });
  } catch (error) {
    console.warn('Could not load testimonials from Firestore:', error.message);
    return [];
  }
};

export const fetchAllTestimonialsAdmin = async () => {
  if (!isFirebaseConfigured) return [];
  return await getCollectionDocuments(COLLECTION, {
    orderField: 'createdAt',
    direction: 'desc',
  });
};

export const createTestimonial = async (data) => {
  return await addDocument(COLLECTION, {
    clientName: data.clientName.trim(),
    location: (data.location || 'Mumbai').trim(),
    rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
    feedback: data.feedback.trim(),
    photoUrl: (data.photoUrl || '').trim(),
    photoPublicId: data.photoPublicId || '',
    isPublished: data.isPublished !== false,
  });
};

export const updateTestimonial = async (id, data) => {
  return await updateDocument(COLLECTION, id, data);
};

export const deleteTestimonial = async (id) => {
  return await deleteDocument(COLLECTION, id);
};
