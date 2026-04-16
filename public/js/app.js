import { initAuth, currentUser } from "./auth.js";
import { fetchEvents, updateUserVibe, subscribeToChat, sendMessage } from "./db-api.js";
// Also import seed logic so it's available in console
import "./seed-db.js";

document.addEventListener("DOMContentLoaded", () => {
    
    // Initialize Auth across all pages
    initAuth((user) => {
        // We have a user! Execute page-specific logic
        
        const path = window.location.pathname;

        // --- DISCOVER PAGE LOGIC ---
        if (path.endsWith("index.html") || path === "/") {
            loadEventsToGrid();
        }

        // --- VIBE CHECK PAGE LOGIC ---
        if (path.endsWith("vibe-check.html")) {
            setupVibeCheckForm(user);
        }

        // --- INBOX PAGE LOGIC ---
        if (path.endsWith("inbox.html")) {
            setupChat(user);
        }
    });

});

// ============================================
// Page Specific Handlers
// ============================================

async function loadEventsToGrid() {
    const events = await fetchEvents();
    console.log("Loaded Events from DB:", events);
    // In a real implementation with front-end components, we would 
    // map over `events` and generate the HTML to append to the #events-grid
    // Since this is plain HTML right now, we log them to prove connection.
    if (events.length === 0) {
        console.warn("No events found. You might need to run window.seedFirebaseDatabase() in console!");
    }
}

function setupVibeCheckForm(user) {
    const nextBtn = document.getElementById("next-vibe-btn");
    const radioButtons = document.querySelectorAll('input[name="energy"]');
    
    if (nextBtn) {
        nextBtn.addEventListener("click", async (e) => {
            e.preventDefault();
            
            // Find selected radio
            let selectedVibe = "unassigned";
            for (const rb of radioButtons) {
                if (rb.checked) {
                    selectedVibe = rb.value;
                    break;
                }
            }
            
            // Save to database
            const success = await updateUserVibe(user.uid, selectedVibe);
            if (success) {
                // Navigate to next screen
                window.location.href = "inbox.html"; 
            }
        });
    }
}

function setupChat(user) {
    const chatContainer = document.getElementById("chat-messages-container");
    const chatInput = document.getElementById("chat-input");
    const sendBtn = document.getElementById("send-chat-btn");
    
    // Hardcoded demo match ID for prototype purposes
    const activeMatchId = "DEMO_MATCH_123";

    if (chatContainer && chatInput && sendBtn) {
        
        // Listen to Firestore
        subscribeToChat(activeMatchId, (messages) => {
            chatContainer.innerHTML = ""; // Clear current
            
            // Re-render
            messages.forEach(msg => {
                const isMine = msg.senderId === user.uid;
                
                const wrapper = document.createElement("div");
                wrapper.className = `flex w-full mt-4 ${isMine ? 'justify-end' : 'justify-start items-end gap-2'}`;
                
                let html = "";
                if (isMine) {
                    html = `
                        <div class="max-w-[70%] text-right">
                            <div class="bg-gradient-to-r from-[#a3a6ff] to-[#34b5fa] text-[#060e20] font-medium px-5 py-3 rounded-2xl rounded-br-sm text-sm leading-relaxed inline-block text-left shadow-[0_5px_15px_-3px_rgba(52,181,250,0.3)]">
                                ${msg.text}
                            </div>
                        </div>
                    `;
                } else {
                    html = `
                        <div class="w-6 h-6 rounded-full bg-[#192540] flex-shrink-0 mb-6 flex items-center justify-center">
                             <i data-lucide="user" class="w-3 h-3 text-[#a3aac4]"></i>
                        </div>
                        <div class="max-w-[70%]">
                            <div class="bg-[#192540] text-white px-5 py-3 rounded-2xl rounded-bl-sm border border-[#40485d]/30 text-sm leading-relaxed">
                                ${msg.text}
                            </div>
                        </div>
                    `;
                }
                
                wrapper.innerHTML = html;
                chatContainer.appendChild(wrapper);
                lucide.createIcons({ root: wrapper });
            });
            
            // Auto scroll to bottom
            chatContainer.scrollTop = chatContainer.scrollHeight;
        });

        // Send new message
        sendBtn.addEventListener("click", () => {
            const text = chatInput.value.trim();
            if (text.length > 0) {
                sendMessage(activeMatchId, user.uid, text);
                chatInput.value = "";
            }
        });
        
        chatInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                sendBtn.click();
            }
        })
    }
}
