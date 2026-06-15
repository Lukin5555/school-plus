/**
 * Isolated Firebase module (MOCK).
 *
 * On this prototype, authorization is optional — every feature works for guests.
 * This file fakes the Firebase Auth surface so the rest of the app can be wired
 * up exactly as it would be with a real backend. To go live, drop your real
 * Firebase config and SDK calls into the marked block below; the consuming code
 * (see `src/context/AuthContext.tsx`) does not need to change.
 */

// === МЕСТО ДЛЯ ПОДКЛЮЧЕНИЯ FIREBASE ===
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
//
// const firebaseConfig = {
//   apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
//   authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
// };
//
// export const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// === КОНЕЦ БЛОКА FIREBASE ===

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
}

const FAKE_LATENCY_MS = 600;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Mock sign-in. Replace the body with `signInWithEmailAndPassword(auth, ...)`. */
export async function mockLogin(email: string): Promise<AppUser> {
  await delay(FAKE_LATENCY_MS);
  return {
    uid: `mock-${email}`,
    email,
    displayName: email.split("@")[0] || "Ученик",
  };
}

/** Mock registration. Replace with `createUserWithEmailAndPassword(auth, ...)`. */
export async function mockRegister(
  email: string,
  displayName: string,
): Promise<AppUser> {
  await delay(FAKE_LATENCY_MS);
  return {
    uid: `mock-${email}`,
    email,
    displayName: displayName || email.split("@")[0] || "Ученик",
  };
}

/** Mock sign-out. Replace with `signOut(auth)`. */
export async function mockLogout(): Promise<void> {
  await delay(FAKE_LATENCY_MS / 2);
}
