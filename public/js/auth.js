import { signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

// Keep track of the current user
export let currentUser = null;

// Initialize Authentication listener
export function initAuth(onUserReady) {
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            currentUser = user;
            await ensureUserProfile(user.uid);
            console.log("Logged in as:", user.uid);
            if (onUserReady) onUserReady(user);
        } else {
            console.log("No user signed in. Attempting anonymous login...");
            signInAnonymously(auth).catch(error => {
                console.error("Auth Error:", error.code, error.message);
            });
        }
    });
}

// Ensure the user has a profile document in Firestore
async function ensureUserProfile(uid) {
    try {
        const userRef = doc(db, "users", uid);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) {
            await setDoc(userRef, {
                createdAt: new Date(),
                displayName: "Anonymous Vibe " + uid.substring(0, 4),
                energyPreference: "unassigned",
                tags: []
            });
        }
    } catch (e) {
        console.warn("Could not create user profile right now.", e);
    }
}
