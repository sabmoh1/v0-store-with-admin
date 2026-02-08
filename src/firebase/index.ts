import {initializeApp, getApp, getApps, FirebaseApp} from 'firebase/app';
import {getAuth, Auth} from 'firebase/auth';
import {getFirestore, Firestore} from 'firebase/firestore';
import {firebaseConfig} from './config';

import {FirebaseProvider} from './provider';
import {FirebaseClientProvider} from './client-provider';
import {useUser} from './auth/use-user';

function initializeFirebase(): {
  firebaseApp: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
} {
  if (!firebaseConfig.apiKey) {
    console.warn(
      'Firebase config is missing, Firebase features will be disabled.'
    );
    return {firebaseApp: null, auth: null, firestore: null};
  }

  try {
    const firebaseApp = !getApps().length
      ? initializeApp(firebaseConfig)
      : getApp();
    const auth = getAuth(firebaseApp);
    const firestore = getFirestore(firebaseApp);

    return {firebaseApp, auth, firestore};
  } catch (error) {
    console.error('Firebase initialization error:', error);
    return {firebaseApp: null, auth: null, firestore: null};
  }
}

export {
  initializeFirebase,
  FirebaseProvider,
  FirebaseClientProvider,
  useUser,
};
