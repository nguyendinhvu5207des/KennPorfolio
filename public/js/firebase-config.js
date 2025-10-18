//Cấu hình Firebase

// Import các hàm từ Firebase SDK
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Cấu hình Firebase của ứng dụng web của bạn
const firebaseConfig = {
  apiKey: "AIzaSyCBqpvAYiRmbvrJ3j0iTgjwTZ9WAaiJn0",
  authDomain: "kenn-portfolio.firebaseapp.com",
  projectId: "kenn-portfolio",
  storageBucket: "kenn-portfolio.appspot.com",
  messagingSenderId: "418769132447",
  appId: "1:418769132447:web:a585eefc222939425a3baa",
  measurementId: "G-TR4SYQ255"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
