import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBSx3NuOiNEgPigR27Q20M45rV2TAhUXd8",
  authDomain: "stravex-eb597.firebaseapp.com",
  projectId: "stravex-eb597",
  messagingSenderId: "350812898993",
  appId: "1:350812898993:web:f4e8586f1103add4b98490",
  measurementId: "G-WGFKMTR775"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export default app;


