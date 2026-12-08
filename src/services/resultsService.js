import {
  getCollectionDocuments,
  addDocument,
  updateDocument,
  deleteDocument,
} from '../firebase/firestoreService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';

const COLLECTION = 'results';

/**
 * Fetch published results (Client Transformations & Athlete Achievements) for Public Site.
 * Strictly returns ONLY admin-uploaded results — never invents client results.
 */
export const fetchPublicResults = async () => {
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
    console.warn('Could not load results from Firestore:', error.message);
    return [];
  }
};

export const fetchAllResultsAdmin = async () => {
  if (!isFirebaseConfigured) return [];
  return await getCollectionDocuments(COLLECTION, {
    orderField: 'createdAt',
    direction: 'desc',
  });
};

export const createResult = async (resultData) => {
  return await addDocument(COLLECTION, {
    type: resultData.type || 'transformation', // 'transformation' | 'achievement'
    clientName: resultData.clientName.trim(),
    title: (resultData.title || '').trim(),
    duration: (resultData.duration || '').trim(),
    description: resultData.description.trim(),
    beforeImageUrl: (resultData.beforeImageUrl || '').trim(),
    beforePublicId: resultData.beforePublicId || '',
    afterImageUrl: (resultData.afterImageUrl || '').trim(),
    afterPublicId: resultData.afterPublicId || '',
    achievementImageUrl: (resultData.achievementImageUrl || '').trim(),
    achievementPublicId: resultData.achievementPublicId || '',
    medalOrAward: (resultData.medalOrAward || '').trim(),
    isPublished: resultData.isPublished !== false,
  });
};

export const updateResult = async (id, data) => {
  return await updateDocument(COLLECTION, id, data);
};

export const deleteResult = async (id) => {
  return await deleteDocument(COLLECTION, id);
};
