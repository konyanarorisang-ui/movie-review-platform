import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBYYwRF3pNe_sc8eeyiDXI6XP1R8a9-Yz8",
  authDomain: "movie-review-94bad.firebaseapp.com",
  projectId: "movie-review-94bad",
  storageBucket: "movie-review-94bad.firebasestorage.app",
  messagingSenderId: "859611973087",
  appId: "1:859611973087:web:80198c5fef699d0fbfb06a"
};

const app = initializeApp(firebaseConfig);
export default app;