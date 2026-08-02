// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBOwt2CpF5T9f5gigQLi4UIA0KcX7uM67c",
  authDomain: "khanhduy-3aa91.firebaseapp.com",
  projectId: "khanhduy-3aa91",
  storageBucket: "khanhduy-3aa91.firebasestorage.app",
  messagingSenderId: "471230011703",
  appId: "1:471230011703:web:2cfdb38f12ff95da08a2b2",
  measurementId: "G-2C049PNMY5"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);