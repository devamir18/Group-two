// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyD5RNohdKDn7ozpch6GXsq1NGHh6UlVctU",
  authDomain: "core-library-6352a.firebaseapp.com",
  projectId: "core-library-6352a",
  storageBucket: "core-library-6352a.appspot.com",
  messagingSenderId: "40882313046",
  appId: "1:40882313046:web:f9c37b69caabb4a4b668f7",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
