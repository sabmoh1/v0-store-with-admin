import {initializeApp, getApp, getApps, FirebaseApp} from 'firebase/app';
import {getAuth, Auth} from 'firebase/auth';
import {getFirestore, Firestore} from 'firebase/firestore';
import {firebaseConfig} from './config';

import {FirebaseProvider, useFirebase} from './provider';
import {FirebaseClientProvider} from './client-provider';
import {useUser} from './auth/use-user';

function initializeFirebase(): {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
} {
  if (!firebaseConfig.apiKey) {
    throw new Error('Firebase API Key is missing. Please check your .env file.');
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
    throw error;
  }
}

export {
  initializeFirebase,
  FirebaseProvider,
  useFirebase,
  FirebaseClientProvider,
  useUser,
};
