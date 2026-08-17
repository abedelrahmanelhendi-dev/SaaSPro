// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_Q8lGRG8fQ4BTLqztEkZEgE8dj7kEJls",
  authDomain: "saaspro-app.firebaseapp.com",
  projectId: "saaspro-app",
  storageBucket: "saaspro-app.firebasestorage.app",
  messagingSenderId: "60164322107",
  appId: "1:60164322107:web:c2e1c73ff0d1ca35bbbd1e",
  measurementId: "G-QG190C1ZZH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// تصدير المصادقة وقاعدة البيانات ليتم استخدامها في باقي التطبيق بدون أخطاء
export const auth = getAuth(app);
export const db = getFirestore(app);