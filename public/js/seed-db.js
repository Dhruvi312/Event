import { collection, addDoc, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

const DUMMY_EVENTS = [
    {
        title: "Future Sound Lab: AI & Vinyl",
        category: "Tech / Networking",
        attendees: 140,
        description: "A deep dive into how generative AI is reshaping analog audio production.",
        energyLabel: "High Energy",
        energyPercent: 85
    },
    {
        title: "Web3 Founders Brunch",
        category: "Tech",
        time: "Sat, 11:00 AM",
        venue: "Nexus Hub, West Side",
        attendees: 42,
        energyLabel: "Balanced",
        energyPercent: 50
    },
    {
        title: "Midnight Canvas Lounge",
        category: "Creative",
        time: "Tomorrow, 9:00 PM",
        venue: "The Foundry Arts, Brooklyn",
        attendees: 80,
        energyLabel: "Chill / Low",
        energyPercent: 30
    },
    {
        title: "Underground Echoes",
        category: "Music",
        time: "Friday, 10:00 PM",
        venue: "Vault 172, Downtown",
        attendees: 300,
        energyLabel: "Intense Pulse",
        energyPercent: 95
    }
];

export async function seedDatabase() {
    console.log("Seeding database with testing data...");
    
    // Seed Events
    const eventsRef = collection(db, "events");
    for (let eq of DUMMY_EVENTS) {
        try {
            await addDoc(eventsRef, eq);
            console.log("Added event:", eq.title);
        } catch (e) {
            console.error("Error adding event:", e);
        }
    }
    
    // Seed a dummy match for testing Chat (Match ID: 'DEMO_MATCH_123')
    try {
        await setDoc(doc(db, "matches", "DEMO_MATCH_123"), {
            users: ["dummy_user_1", "dummy_user_2"],
            matchPercentage: 98,
            status: "active"
        });
        console.log("Added demo match: DEMO_MATCH_123");
    } catch (e) {
        console.error("Error creating demo match:", e);
    }
    
    alert("Database seeded successfully! Please check your Firestore console.");
}

// Attach to window so it can be triggered from browser console manually for testing
window.seedFirebaseDatabase = seedDatabase;
