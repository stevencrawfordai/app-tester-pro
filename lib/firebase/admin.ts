import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let cachedApp: App | null = null;

export function isFirebaseAdminConfigured(): boolean {
  return Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
}

/**
 * Returns an initialized Admin app, or null when no service account is
 * configured. Callers (lib/firebase/firestore.ts) fall back to an in-memory
 * mock store when this returns null, so the full lead workflow is runnable
 * locally with zero Firebase setup.
 */
export function getFirebaseAdminApp(): App | null {
  if (!isFirebaseAdminConfigured()) return null;
  if (cachedApp) return cachedApp;

  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON as string;
  const serviceAccount = JSON.parse(raw);

  cachedApp = getApps()[0] ?? initializeApp({ credential: cert(serviceAccount) });

  return cachedApp;
}

export function getFirestoreAdmin(): Firestore | null {
  const app = getFirebaseAdminApp();
  return app ? getFirestore(app) : null;
}
