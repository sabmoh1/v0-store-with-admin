'use client';
import React, { useMemo } from 'react';
import {FirebaseProvider, initializeFirebase} from '@/firebase';
import type { FirebaseContextValue } from '@/firebase/provider';

export function FirebaseClientProvider({children}: {children: React.ReactNode}) {
  const firebaseContextValue = useMemo<FirebaseContextValue>(() => {
    try {
      return initializeFirebase();
    } catch (e) {
      console.error(e);
      return { firebaseApp: null, auth: null, firestore: null };
    }
  }, []);

  return (
    <FirebaseProvider value={firebaseContextValue}>
      {children}
    </FirebaseProvider>
  );
}
