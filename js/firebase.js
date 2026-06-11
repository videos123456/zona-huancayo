import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB7DmoeFLl418q-GEvzbFX6OLslxHSR47Q",
  authDomain: "zona-joven-12a92.firebaseapp.com",
  databaseURL: "https://zona-joven-12a92-default-rtdb.firebaseio.com",
  projectId: "zona-joven-12a92",
  storageBucket: "zona-joven-12a92.firebasestorage.app",
  messagingSenderId: "895260287527",
  appId: "1:895260287527:web:d1f52d1c554e5153cfa402",
  measurementId: "G-JN8QJ2RHTB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);