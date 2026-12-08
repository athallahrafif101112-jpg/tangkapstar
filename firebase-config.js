// firebase-config.js
// Dipakai sebagai ES module lewat CDN, tanpa Node.js, npm, atau terminal.
// Cara pakai di index.html:
//   <script type="module">
//     import { db, auth } from "./firebase-config.js";
//   </script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDfLDSC-Q7-0Ni7myAhBcse-Gl2RNTJLbg",
  authDomain: "tangkapbintangpt3.firebaseapp.com",
  projectId: "tangkapbintangpt3",
  storageBucket: "tangkapbintangpt3.firebasestorage.app",
  messagingSenderId: "875681393277",
  appId: "1:875681393277:web:519e7429a638784d97df14"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app); // Siap dipakai bila nanti butuh login (mis. login anonim untuk papan skor).

export { app, db, auth };
