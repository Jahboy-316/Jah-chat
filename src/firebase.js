import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAUQDqWvqtiTT8Kb_-OEbs-omru31sBuZM",
    authDomain: "jahchat-web.firebaseapp.com",
    projectId: "jahchat-web",
    storageBucket: "jahchat-web.firebasestorage.app",
    messagingSenderId: "323974869185",
    appId: "1:323974869185:web:2ae32690ce29b365ca6440",
    measurementId: "G-602YVHR6K1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);