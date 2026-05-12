import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDemo-replace-with-your-key",
  authDomain: "gcloud-config-get-value-project.firebaseapp.com",
  projectId: "gcloud-config-get-value-project",
  storageBucket: "gcloud-config-get-value-project.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000",
};

// ──────────────────────────────────────────────
// HOW TO SET UP:
// 1. Go to https://console.firebase.google.com
// 2. Create a project (or use existing)
// 3. Enable Authentication → Google sign-in
// 4. Go to Project Settings → General → Your apps → Web
// 5. Copy the config object and paste it above
// 6. Add your deployed domain to Authorized domains
//    (Authentication → Settings → Authorized domains)
// ──────────────────────────────────────────────

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOut() {
  return fbSignOut(auth);
}

export function onAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export type { User };
