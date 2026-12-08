import {
  getCollectionDocuments,
  addDocument,
  setDocument,
  updateDocument,
  deleteDocument,
} from '../firebase/firestoreService';
import { isFirebaseConfigured } from '../firebase/firebaseConfig';
import { DEFAULT_SERVICES } from '../utils/constants';

const COLLECTION = 'services';

/**
 * Fetch active services for public website.
 * Falls back cleanly to the 8 core COACHING WITH OMKAR services if Firestore has no services yet.
 */
export const fetchPublicServices = async () => {
  if (!isFirebaseConfigured) {
    return DEFAULT_SERVICES;
  }

  try {
    const docs = await getCollectionDocuments(COLLECTION, {
      filters: [['isActive', '==', true]],
      orderField: null,
    });

    if (!docs || docs.length === 0) {
      return DEFAULT_SERVICES;
    }

    return docs.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (error) {
    console.warn('Falling back to default services structure:', error.message);
    return DEFAULT_SERVICES;
  }
};

/**
 * Fetch all services for Admin Management (both active & disabled)
 */
export const fetchAllServicesAdmin = async () => {
  if (!isFirebaseConfigured) return [];
  const docs = await getCollectionDocuments(COLLECTION, { orderField: null });
  return docs.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
};

export const createService = async (serviceData) => {
  return await addDocument(COLLECTION, {
    title: serviceData.title.trim(),
    shortDescription: serviceData.shortDescription.trim(),
    fullDescription: (serviceData.fullDescription || serviceData.shortDescription).trim(),
    imageUrl: (serviceData.imageUrl || '').trim(),
    imagePublicId: serviceData.imagePublicId || '',
    highlights: Array.isArray(serviceData.highlights) ? serviceData.highlights : [],
    isActive: serviceData.isActive !== false,
    order: Number(serviceData.order) || 10,
  });
};

export const updateService = async (id, serviceData) => {
  return await updateDocument(COLLECTION, id, serviceData);
};

export const deleteService = async (id) => {
  return await deleteDocument(COLLECTION, id);
};

/**
 * Seed the 6 default services into Firestore so the admin can edit/manage them directly
 */
export const seedDefaultServices = async () => {
  for (const service of DEFAULT_SERVICES) {
    const { id, ...rest } = service;
    await setDocument(COLLECTION, id, rest, true);
  }
  return true;
};
