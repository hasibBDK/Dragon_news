// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqCXfZVQLnnnIyDzMY5XHXUcODW9MMxYI",
  authDomain: "dragon-news-292a7.firebaseapp.com",
  projectId: "dragon-news-292a7",
  storageBucket: "dragon-news-292a7.firebasestorage.app",
  messagingSenderId: "43130240092",
  appId: "1:43130240092:web:7a0fd914813e014d2aba99"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;