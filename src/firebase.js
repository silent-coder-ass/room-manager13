import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqrcUFJZoMsVWVD-GyTP2hne1srVOFiwo",
  authDomain: "room-6d3c4.firebaseapp.com",
  projectId: "room-6d3c4",
  storageBucket: "room-6d3c4.firebasestorage.app",
  messagingSenderId: "405522650238",
  appId: "1:405522650238:web:14a8090877827659b1342f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
