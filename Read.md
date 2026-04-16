Implementation Plan: VibePulse Firebase Backend
This plan outlines how we will transform the static HTML UI into a fully functional web app driven by a Firebase backend. We will implement data models for Events, Users, Matches, and Chat Messages, all utilizing the Firebase v10 Modular Web SDK directly via CDN within your plain HTML/JS structure.

Goal
Connect the application to Firebase Authentication and Cloud Firestore so that data (events, matches, chat) is dynamic and interactive.

Proposed Architecture
1. Database Schema (Firestore)
We will create four primary collections:

users: Stores user profile data, vibe preferences, and tags.
events: Stores event details (name, date, tags, vibe meter values, connected users).
matches: Stores relationships between two users (e.g., Elora and Julian) and their compatibility score.
messages: A subcollection under matches (or top-level) capturing real-time chat between users.
2. File & Logic Changes
We will create a modular JavaScript structure in the public/js/ directory:

public/js/firebase-config.js
Initializes the Firebase App and exports auth and db (Firestore).

public/js/auth.js
Handles user login. To avoid building a full signup screen initially and breaking the UX flow, we will use Firebase Anonymous Authentication. When a user loads the page, they are automatically assigned a unique user ID and a generated "Profile" in the users collection.

public/js/db-api.js
Contains all the helper functions for querying the database:

fetchEvents()
fetchMatches(userId)
subscribeToChat(matchId, callback)
sendMessage(matchId, text, senderId)
Updates to HTML Files
Add <script type="module" src="./js/app.js"></script> to index.html, inbox.html, etc.
In index.html: Replace the hardcoded Event cards with a rendering loop that pulls from Firestore.
In inbox.html: Connect the chat input field to sendMessage(), and wire the chat log to subscribeToChat() for real-time incoming messages.
In vibe-check.html: Ensure form submission updates the active user's "Vibe" document in Firestore.
Dummy Data Seeder
I will create a temporary js/seed-db.js script mimicking a backend admin tool to pre-populate Firestore with the "Electric Sky Rooftop Session" and matches like "Elora Vane", ensuring you have data to look at upon loading.

Open Questions
IMPORTANT

Firebase Project Linking: Right now, my system environment shows you aren't logged into the Firebase CLI. We have two options:
Option A: I can provide you generic Firebase boilerplate code. You will need to go to your Firebase Console, create a web app, copy the firebaseConfig keys, and paste them into firebase-config.js.
Option B: You can run firebase login in your terminal and select an existing project. I can then automatically fetch the config and provision the backend. Which do you prefer?
Authentication: Is Automatic/Anonymous authentication okay for now, or did you specifically want an Email/Password login screen built first?
Verification Plan
Ensure the events load successfully on index.html from the database.
In inbox.html, verify that typing and sending a message logs it into the Firestore DB and it appears instantly.
Test that vibe-check.html accurately updates the user's data structure in the DB when selecting a preference.
