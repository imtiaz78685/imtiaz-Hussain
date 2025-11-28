import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { 
    getAuth, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCeov6ONB12jGk74PAAVtBVAx62mgu-wmI",
  authDomain: "imtiaz-typing-master.firebaseapp.com",
  projectId: "imtiaz-typing-master",
  storageBucket: "imtiaz-typing-master.firebasestorage.app",
  messagingSenderId: "206675251632",
  appId: "1:206675251632:web:2a18a3a1dc50f431a90675",
  measurementId: "G-5DCZX14K9L"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// ---------------- REGISTER ----------------
window.register = function () {
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    createUserWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Account Created Successfully!");
            window.location.href = "login.html";
        })
        .catch((error) => {
            alert(error.message);
        });
};

// ---------------- LOGIN ----------------
window.login = function () {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Logged in Successfully!");
            window.location.href = "index.html";
        })
        .catch((error) => {
            alert(error.message);
        });
};

// ---------------- GOOGLE LOGIN ----------------
window.googleLogin = function () {
    const provider = new GoogleAuthProvider();
    
    signInWithPopup(auth, provider)
        .then(() => {
            alert("Google Login Successful!");
            window.location.href = "index.html";
        })
        .catch((error) => {
            alert(error.message);
        });
};