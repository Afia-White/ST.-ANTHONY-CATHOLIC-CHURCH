  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

  import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
  const firebaseConfig = {
    apiKey: "AIzaSyBG5FYBWB7Fn-RchkRw4orLqh0wY1kXros",
    authDomain: "school-cms-learning-a7039.firebaseapp.com",
    projectId: "school-cms-learning-a7039",
    storageBucket: "school-cms-learning-a7039.firebasestorage.app",
    messagingSenderId: "670727392148",
    appId: "1:670727392148:web:3c00fbc7a4888e78435d81"
  };
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  export {db };