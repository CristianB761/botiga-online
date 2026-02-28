import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCuT_7p9gSsiX8gLuDW-qgqmJd85ZeEeMA",
  authDomain: "botiga-online-2025.firebaseapp.com",
  projectId: "botiga-online-2025",
  storageBucket: "botiga-online-2025.firebasestorage.app",
  messagingSenderId: "759047780595",
  appId: "1:759047780595:web:cf876c878b73c0febf1f86"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;