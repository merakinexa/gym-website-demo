  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"
  import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDeqryaNkZQ0pEcahM4aKwvQLedIrvrEQQ",
    authDomain: "gym-website-8f79e.firebaseapp.com",
    databaseURL: "https://gym-website-8f79e-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "gym-website-8f79e",
    storageBucket: "gym-website-8f79e.firebasestorage.app",
    messagingSenderId: "392160149009",
    appId: "1:392160149009:web:0ea0f2334f743a57473bb0",
    measurementId: "G-5E6PPLFCSP"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  export const auth = getAuth(app)
export const db = getFirestore(app)