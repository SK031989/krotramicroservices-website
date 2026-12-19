import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export function isFirebasePhoneAuthEnabled() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.authDomain);
}

export function getFirebaseAuth() {
  if (!isFirebasePhoneAuthEnabled()) {
    throw new Error('Firebase Phone Auth is not configured.');
  }
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return getAuth(app);
}

export function normalizeIndianE164(rawTarget) {
  const trimmed = String(rawTarget || '').trim();
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return `+${digits}`;
}

export async function sendFirebasePhoneOtp(rawTarget, containerElement) {
  const auth = getFirebaseAuth();
  if (!containerElement) {
    throw new Error('Verification widget is not ready. Please try again.');
  }
  if (window.__krotraRecaptchaVerifier) {
    try {
      window.__krotraRecaptchaVerifier.clear();
    } catch {
      // Ignore cleanup errors from stale verifier instances
    }
    window.__krotraRecaptchaVerifier = null;
  }
  containerElement.innerHTML = '';

  const verifier = new RecaptchaVerifier(auth, containerElement, {
    size: 'invisible',
    'expired-callback': () => {
      if (window.__krotraRecaptchaVerifier === verifier) {
        window.__krotraRecaptchaVerifier = null;
      }
    },
  });
  window.__krotraRecaptchaVerifier = verifier;
  await verifier.render();
  const phoneNumber = normalizeIndianE164(rawTarget);

  return signInWithPhoneNumber(auth, phoneNumber, verifier);
}
