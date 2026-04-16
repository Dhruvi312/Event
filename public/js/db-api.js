import { collection, getDocs, doc, getDoc, updateDoc, query, where, addDoc, onSnapshot, serverTimestamp, orderBy } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

// === USER API ===
export async function updateUserVibe(uid, energyType) {
    try {
        const userRef = doc(db, "users", uid);
        await updateDoc(userRef, {
            energyPreference: energyType,
            updatedAt: serverTimestamp()
        });
        return true;
    } catch (e) {
        console.error("Error updating user vibe: ", e);
        return false;
    }
}

// === EVENTS API ===
export async function fetchEvents() {
    try {
        const eventsSnapshot = await getDocs(collection(db, "events"));
        const events = [];
        eventsSnapshot.forEach((doc) => {
            events.push({ id: doc.id, ...doc.data() });
        });
        return events;
    } catch (e) {
        console.error("Error fetching events: ", e);
        return [];
    }
}

// === CHAT / MATCHES API ===
export function subscribeToChat(matchId, onNewMessages) {
    const q = query(
        collection(db, `matches/${matchId}/messages`),
        orderBy("timestamp", "asc")
    );
    
    return onSnapshot(q, (snapshot) => {
        const messages = [];
        snapshot.forEach((doc) => {
            messages.push({ id: doc.id, ...doc.data() });
        });
        onNewMessages(messages);
    }, (error) => {
        console.error("Error listening to chat:", error);
    });
}

export async function sendMessage(matchId, senderId, text) {
    try {
        const messagesRef = collection(db, `matches/${matchId}/messages`);
        await addDoc(messagesRef, {
            text: text,
            senderId: senderId,
            timestamp: serverTimestamp()
        });
    } catch (e) {
        console.error("Error sending message: ", e);
    }
}
