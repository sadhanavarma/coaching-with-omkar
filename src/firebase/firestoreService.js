import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebaseConfig';

/**
 * Generic Firestore CRUD & Query Helper Service
 */

export const getCollectionDocuments = async (
  collectionName,
  { orderField = 'createdAt', direction = 'desc', filters = [] } = {}
) => {
  const colRef = collection(db, collectionName);
  const constraints = [];

  filters.forEach(([field, op, value]) => {
    constraints.push(where(field, op, value));
  });

  if (orderField) {
    constraints.push(orderBy(orderField, direction));
  }

  const q = constraints.length > 0 ? query(colRef, ...constraints) : colRef;
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
};

export const subscribeToCollection = (
  collectionName,
  callback,
  onError,
  { orderField = 'createdAt', direction = 'desc', filters = [] } = {}
) => {
  const colRef = collection(db, collectionName);
  const constraints = [];

  filters.forEach(([field, op, value]) => {
    constraints.push(where(field, op, value));
  });

  if (orderField) {
    constraints.push(orderBy(orderField, direction));
  }

  const q = constraints.length > 0 ? query(colRef, ...constraints) : colRef;
  return onSnapshot(
    q,
    (snapshot) => {
      const docs = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      callback(docs);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
};

export const getDocumentById = async (collectionName, id) => {
  const docRef = doc(db, collectionName, id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

export const addDocument = async (collectionName, data) => {
  const colRef = collection(db, collectionName);
  const docRef = await addDoc(colRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const setDocument = async (collectionName, id, data, merge = true) => {
  const docRef = doc(db, collectionName, id);
  await setDoc(
    docRef,
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge }
  );
  return true;
};

export const updateDocument = async (collectionName, id, data) => {
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
  return true;
};

export const deleteDocument = async (collectionName, id) => {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
  return true;
};

export { serverTimestamp };
