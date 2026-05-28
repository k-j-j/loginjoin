import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
const firebaseConfig = {
  apiKey: "AIzaSyAfc7V7kKEE4KheMBFDaNamvzevLrW22VM",
  authDomain: "fbtest-853ba.firebaseapp.com",
  projectId: "fbtest-853ba",
  storageBucket: "fbtest-853ba.appspot.com",
  messagingSenderId: "461266815575",
  appId: "1:461266815575:web:8829208e46975c888e3112"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);