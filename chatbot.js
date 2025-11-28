class GroqChatbot {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('typingMasterUser')) || null;
        this.messages = [];
        this.isTyping = false;
        
        // Groq API configuration (Note: In production, use environment variables)
        this.groqApiKey = 'your-groq-api-key-here'; // Replace with actual API key
        this.groqApiUrl = 'https://api.groq.com/openai/v1/chat/completions';
        
        this.initializeElements();
        this.bindEvents();
        this.updateUserInfo();
        this.loadChatHistory();
        this.updateSidebarStats();
    }

    initializeElements() {
        // Chat elements
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendMessage = document.getElementById('sendMessage');
        this.clearChat = document.getElementById('clearChat');
        this.exportChat = document.getElementById('exportChat');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.charCount = document.getElementById('charCount');
        this.aiStatus = document.getElementById('aiStatus');
        
        // Quick topic buttons
        this.topicButtons = document.querySelectorAll('.topic-btn');
        
        // Input actions
        this.attachFile = document.getElementById('attachFile');
        this.voiceInput = document.getElementById('voiceInput');
        
        // Settings modal (if exists)
        this.settingsModal = document.getElementById('settingsModal');
        this.closeSettings = document.getElementById('closeSettings');
        
        // User elements
        this.userWelcome = document.getElementById('userWelcome');
        this.logoutBtn = document.getElementById('logoutBtn');
        
        // Sidebar stats
        this.sidebarWpm = document.getElementById('sidebarWpm');
        this.sidebarBestWpm = document.getElementById('sidebarBestWpm');
        this.sidebarAccuracy = document.getElementById('sidebarAccuracy');
    }

    bindEvents() {
        // Chat input events
        this.chatInput.addEventListener('input', () => this.updateCharCount());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });
        
        // Send button
        this.sendMessage.addEventListener('click', () => this.handleSendMessage());
        
        // Quick topic buttons
        this.topicButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.chatInput.value = btn.dataset.topic;
                this.updateCharCount();
                this.handleSendMessage();
            });
        });
        
        // Chat actions
        this.clearChat.addEventListener('click', () => this.clearChatHistory());
        this.exportChat.addEventListener('click', () => this.exportChatHistory());
        
        // Input actions
        this.attachFile.addEventListener('click', () => this.handleFileAttach());
        this.voiceInput.addEventListener('click', () => this.handleVoiceInput());
        
        // Settings modal
        if (this.closeSettings) {
            this.closeSettings.addEventListener('click', () => this.hideSettings());
        }
        
        // User actions
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    updateUserInfo() {
        if (this.currentUser) {
            this.userWelcome.textContent = `Welcome, ${this.currentUser.username}!`;
        } else {
            this.userWelcome.textContent = 'Welcome, Guest!';
        }
    }

    updateSidebarStats() {
        if (this.currentUser && this.currentUser.stats) {
            this.sidebarWpm.textContent = this.currentUser.stats.bestWpm || 0;
            this.sidebarBestWpm.textContent = this.currentUser.stats.bestWpm || 0;
            this.sidebarAccuracy.textContent = (this.currentUser.stats.avgAccuracy || 0) + '%';
        } else {
            this.sidebarWpm.textContent = '0';
            this.sidebarBestWpm.textContent = '0';
            this.sidebarAccuracy.textContent = '0%';
        }
    }

    updateCharCount() {
        const count = this.chatInput.value.length;
        this.charCount.textContent = count;
        
        if (count > 800) {
            this.charCount.style.color = '#dc3545';
        } else if (count > 600) {
            this.charCount.style.color = '#ffc107';
        } else {
            this.charCount.style.color = '#6c757d';
        }
    }

    async handleSendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        this.updateCharCount();
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Get AI response
            const response = await this.getGroqResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage('Sorry, I encountered an error. Please try again later. For now, let me provide some general typing tips based on your question.', 'bot');
            
            // Fallback to local responses
            const fallbackResponse = this.getFallbackResponse(message);
            if (fallbackResponse) {
                setTimeout(() => {
                    this.addMessage(fallbackResponse, 'bot');
                }, 1000);
            }
        }
        
        // Save chat history
        this.saveChatHistory();
    }

    async getGroqResponse(message) {
        // Create context-aware prompt
        const systemPrompt = this.createSystemPrompt();
        const userContext = this.getUserContext();
        
        const payload = {
            model: "llama3-8b-8192", // Groq's LLaMA model
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: `${userContext}\n\nUser question: ${message}`
                }
            ],
            max_tokens: 500,
            temperature: 0.7,
            top_p: 0.9
        };

        const response = await fetch(this.groqApiUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.groqApiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Groq API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content.trim();
    }

    createSystemPrompt() {
        return `You are an expert typing instructor and AI assistant for "Imtiaz Typing Master" - a comprehensive typing learning platform created by Imtiaz. Your role is to help users improve their typing skills through personalized guidance, tips, and encouragement.

Key areas you can help with:
- Typing speed improvement techniques
- Proper finger placement and hand positioning
- Accuracy enhancement strategies
- Ergonomics and posture advice
- Practice routines and exercises
- Common typing mistakes and how to fix them
- Motivation and goal setting
- Touch typing methodology
- Keyboard layouts and shortcuts

Your responses should be:
- Encouraging and supportive
- Practical and actionable
- Tailored to the user's current skill level
- Clear and easy to understand
- Focused on typing improvement

Always maintain a friendly, professional tone and provide specific, helpful advice. If asked about non-typing topics, gently redirect the conversation back to typing skills and improvement.`;
    }

    getUserContext() {
        if (!this.currentUser) {
            return "User is not logged in (Guest user). Provide general typing advice suitable for beginners.";
        }

        const stats = this.currentUser.stats || {};
        return `User Profile:
- Username: ${this.currentUser.username}
- Level: ${this.currentUser.level || 1}
- Tests Completed: ${stats.testsCompleted || 0}
- Best WPM: ${stats.bestWpm || 0}
- Average Accuracy: ${stats.avgAccuracy || 0}%
- Total Practice Time: ${stats.totalTime || 0} minutes

Please provide personalized advice based on these statistics.`;
    }

    getFallbackResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        const responses = {
            'speed': `To improve your typing speed:

1. **Master Proper Finger Placement**: Use the home row method (ASDF for left hand, JKL; for right hand)
2. **Practice Regularly**: 15-30 minutes daily is better than long, infrequent sessions
3. **Focus on Accuracy First**: Speed naturally follows accuracy
4. **Use All Fingers**: Don't rely on just a few fingers
5. **Don't Look at the Keyboard**: Train your muscle memory
6. **Practice Common Words**: Focus on frequently used words and letter combinations

${this.currentUser ? `Based on your current best of ${this.currentUser.stats?.bestWpm || 0} WPM, aim to increase by 5-10 WPM gradually.` : 'Start with accuracy, then gradually build speed.'}`,

            'accuracy': `To improve typing accuracy:

1. **Slow Down Initially**: It's better to type slowly and correctly than fast with errors
2. **Use Proper Technique**: Each finger should hit specific keys
3. **Practice Difficult Combinations**: Focus on letter pairs that cause mistakes
4. **Take Breaks**: Fatigue leads to more errors
5. **Use the Backspace Sparingly**: Try to get it right the first time
6. **Practice with Purpose**: Focus on problem areas

${this.currentUser ? `Your current accuracy is ${this.currentUser.stats?.avgAccuracy || 0}%. Aim for 95%+ before focusing on speed.` : 'Aim for 95%+ accuracy before focusing on speed increases.'}`,

            'posture': `Proper typing posture and ergonomics:

1. **Sit Up Straight**: Keep your back straight and shoulders relaxed
2. **Feet Flat on Floor**: Both feet should be flat on the ground
3. **Elbows at 90 Degrees**: Keep your elbows close to your body
4. **Wrists Straight**: Don't bend your wrists up or down
5. **Screen at Eye Level**: Top of screen should be at or below eye level
6. **Take Regular Breaks**: Follow the 20-20-20 rule (every 20 minutes, look at something 20 feet away for 20 seconds)

Good posture prevents injury and improves performance!`,

            'finger': `Proper finger placement (Home Row Method):

**Left Hand:**
- Pinky: A, Q, Z, Tab, Caps Lock, Shift
- Ring: S, W, X
- Middle: D, E, C
- Index: F, R, V, T, G, B

**Right Hand:**
- Index: J, U, M, Y, H, N
- Middle: K, I, ,
- Ring: L, O, .
- Pinky: ;, P, /, [, ], ', Enter, Shift

**Thumbs:** Spacebar

Start by placing your fingers on ASDF (left) and JKL; (right). This is your home position - return here after each keystroke!`,

            'practice': `Effective typing practice routine:

**Daily 20-minute session:**
1. **Warm-up (5 min)**: Type the alphabet, then common words
2. **Technique Focus (10 min)**: Practice specific finger movements or problem keys
3. **Speed Building (5 min)**: Type familiar text focusing on rhythm

**Weekly Goals:**
- Monday/Wednesday/Friday: Focus on accuracy
- Tuesday/Thursday: Focus on speed
- Weekend: Fun practice with games or interesting texts

**Track Your Progress:**
- Record WPM and accuracy daily
- Note problem keys or combinations
- Celebrate improvements!

${this.currentUser ? `You've completed ${this.currentUser.stats?.testsCompleted || 0} tests. Keep up the great work!` : 'Consistency is key - practice a little every day!'}`,

            'mistakes': `Common typing mistakes and fixes:

1. **Looking at Keyboard**: Cover keys with a cloth while practicing
2. **Using Wrong Fingers**: Practice finger-specific exercises
3. **Poor Rhythm**: Use a metronome or typing rhythm exercises
4. **Tension in Hands**: Relax and take breaks
5. **Rushing**: Focus on smooth, consistent movement
6. **Ignoring Errors**: Always correct mistakes to build proper muscle memory

**Quick Fix Exercise**: Type "the quick brown fox jumps over the lazy dog" 10 times focusing on accuracy, not speed.`,

            'motivation': `Stay motivated in your typing journey:

🎯 **Set Realistic Goals**: Increase WPM by 5 every month
🏆 **Track Progress**: Keep a typing journal
🎮 **Make it Fun**: Use typing games and varied texts
👥 **Join Communities**: Connect with other learners
🎉 **Celebrate Wins**: Acknowledge every improvement
📚 **Learn Continuously**: Try new techniques and challenges

Remember: Every expert was once a beginner. Your dedication to improving is already a victory!

${this.currentUser ? `You're at Level ${this.currentUser.level || 1} - keep climbing!` : 'Start your journey today - every keystroke counts!'}`
        };

        // Find matching response
        for (const [keyword, response] of Object.entries(responses)) {
            if (lowerMessage.includes(keyword)) {
                return response;
            }
        }

        // Default response
        return `I'm here to help you improve your typing skills! I can provide guidance on:

• **Speed improvement** techniques
• **Accuracy** enhancement tips  
• **Proper finger placement** and posture
• **Practice routines** and exercises
• **Common mistakes** and how to fix them
• **Motivation** and goal setting

What specific aspect of typing would you like to work on? Just ask me about speed, accuracy, posture, finger placement, practice routines, or any typing-related question!`;
    }

    addMessage(text, sender) {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? (this.currentUser?.username?.[0]?.toUpperCase() || 'U') : '🤖';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.textContent = text;
        
        const messageTime = document.createElement('div');
        messageTime.className = 'message-time';
        messageTime.textContent = new Date().toLocaleTimeString();
        
        content.appendChild(messageText);
        content.appendChild(messageTime);
        messageEl.appendChild(avatar);
        messageEl.appendChild(content);
        
        this.chatMessages.appendChild(messageEl);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        
        // Store message
        this.messages.push({
            text: text,
            sender: sender,
            timestamp: new Date().toISOString()
        });
    }

    showTypingIndicator() {
        this.isTyping = true;
        this.typingIndicator.style.display = 'block';
        this.sendMessage.disabled = true;
        this.aiStatus.innerHTML = '🟡 Thinking...';
    }

    hideTypingIndicator() {
        this.isTyping = false;
        this.typingIndicator.style.display = 'none';
        this.sendMessage.disabled = false;
        this.aiStatus.innerHTML = '🟢 Online';
    }

    clearChatHistory() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            this.chatMessages.innerHTML = `
                <div class="message bot-message">
                    <div class="message-avatar">🤖</div>
                    <div class="message-content">
                        <div class="message-text">
                            Chat cleared! How can I help you improve your typing skills today?
                        </div>
                        <div class="message-time">${new Date().toLocaleTimeString()}</div>
                    </div>
                </div>
            `;
            this.messages = [];
            this.saveChatHistory();
        }
    }

    exportChatHistory() {
        if (this.messages.length === 0) {
            alert('No chat history to export!');
            return;
        }

        const chatData = {
            user: this.currentUser?.username || 'Guest',
            exportDate: new Date().toISOString(),
            messages: this.messages
        };

        const dataStr = JSON.stringify(chatData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `typing-chat-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }

    handleFileAttach() {
        alert('File attachment feature coming soon! For now, you can copy and paste text directly into the chat.');
    }

    handleVoiceInput() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';
            
            recognition.onstart = () => {
                this.voiceInput.style.background = '#dc3545';
                this.voiceInput.title = 'Listening... Click to stop';
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.chatInput.value = transcript;
                this.updateCharCount();
            };
            
            recognition.onend = () => {
                this.voiceInput.style.background = '';
                this.voiceInput.title = 'Voice input';
            };
            
            recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                alert('Voice recognition failed. Please try again.');
                this.voiceInput.style.background = '';
            };
            
            recognition.start();
        } else {
            alert('Voice input is not supported in your browser. Please use Chrome or Edge.');
        }
    }

    saveChatHistory() {
        if (this.currentUser) {
            localStorage.setItem(`chatHistory_${this.currentUser.username}`, JSON.stringify(this.messages));
        }
    }

    loadChatHistory() {
        if (this.currentUser) {
            const saved = localStorage.getItem(`chatHistory_${this.currentUser.username}`);
            if (saved) {
                this.messages = JSON.parse(saved);
                
                // Clear existing messages except welcome
                const welcomeMessage = this.chatMessages.querySelector('.bot-message');
                this.chatMessages.innerHTML = '';
                if (welcomeMessage) {
                    this.chatMessages.appendChild(welcomeMessage);
                }
                
                // Restore messages
                this.messages.forEach(msg => {
                    this.addMessage(msg.text, msg.sender);
                });
            }
        }
    }

    hideSettings() {
        if (this.settingsModal) {
            this.settingsModal.style.display = 'none';
        }
    }

    logout() {
        localStorage.removeItem('typingMasterUser');
        window.location.href = 'index.html';
    }
}

// Initialize the chatbot when page loads
document.addEventListener('DOMContentLoaded', () => {
    new GroqChatbot();
});