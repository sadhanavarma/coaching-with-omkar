import {
  getCollectionDocuments,
  addDocument,
  updateDocument,
  deleteDocument,
} from '../firebase/firestoreService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';

const COLLECTION = 'gallery';

/**
 * Fetch published gallery photos & videos dynamically from Firebase
 */
export const fetchPublicGallery = async () => {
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
    console.warn('Could not load gallery from Firestore:', error.message);
    return [];
  }
};

export const fetchAllGalleryAdmin = async () => {
  if (!isFirebaseConfigured) return [];
  return await getCollectionDocuments(COLLECTION, {
    orderField: 'createdAt',
    direction: 'desc',
  });
};

export const createGalleryItem = async (itemData) => {
  return await addDocument(COLLECTION, {
    title: itemData.title.trim(),
    description: (itemData.description || '').trim(),
    category: itemData.category === 'video' ? 'video' : 'photo', // 'photo' | 'video'
    mediaUrl: itemData.mediaUrl.trim(),
    thumbnailUrl: (itemData.thumbnailUrl || '').trim(),
    publicId: itemData.publicId || '',
    duration: itemData.duration || '',
    isPublished: itemData.isPublished !== false,
  });
};

export const updateGalleryItem = async (id, data) => {
  return await updateDocument(COLLECTION, id, data);
};

export const deleteGalleryItem = async (id) => {
  return await deleteDocument(COLLECTION, id);
};
