class TypingLibrary {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('typingMasterUser')) || null;
        this.currentText = null;
        this.isTyping = false;
        this.startTime = null;
        this.timer = null;
        
        this.library = [
            {
                id: 1,
                title: "The Complete Guide to Programming",
                category: "programming",
                difficulty: "advanced",
                author: "Imtiaz",
                text: "Programming is not just about writing code; it's about solving problems creatively and building solutions that make a difference in the world. Every line of code tells a story, every function serves a purpose, and every algorithm represents a solution to a real-world challenge. The best programmers are not those who memorize syntax, but those who think logically and break down complex problems into manageable pieces. When you start learning programming, you embark on a journey that will transform the way you think about problems and solutions. Programming teaches you to be methodical, patient, and creative all at the same time. You learn to debug not just code, but your own thinking processes. The beauty of programming lies in its ability to turn abstract ideas into concrete, functional applications that can serve millions of users worldwide. Modern programming involves understanding multiple paradigms, from object-oriented programming to functional programming, from procedural to declarative approaches. Each paradigm offers unique advantages and is suited for different types of problems. Object-oriented programming helps you model real-world entities and their relationships, making your code more intuitive and maintainable. Functional programming emphasizes immutability and pure functions, leading to more predictable and testable code. As technology evolves, programmers must continuously adapt and learn new languages, frameworks, and tools. The programming landscape is constantly changing, with new technologies emerging regularly. Cloud computing has revolutionized how we deploy and scale applications, while artificial intelligence and machine learning are opening new frontiers in software development. Mobile development has created opportunities for reaching users anywhere, anytime. Web development continues to evolve with new frameworks and libraries that make building interactive applications easier and more efficient. The key to becoming a successful programmer is not just learning syntax, but developing problem-solving skills, understanding algorithms and data structures, and staying curious about new technologies. Practice coding regularly, contribute to open-source projects, and never stop learning. The programming community is vast and supportive, always ready to help newcomers and share knowledge. Remember that every expert was once a beginner, and every complex application started with a simple 'Hello, World!' program.",
                wordCount: 347,
                description: "Complete guide to programming concepts and philosophy"
            },
            {
                id: 2,
                title: "The Journey to Success: A Complete Guide",
                category: "quotes",
                difficulty: "intermediate",
                author: "Motivational Masters",
                text: "Success is not final, failure is not fatal: it is the courage to continue that counts. The path to achievement is paved with persistence, dedication, and the willingness to learn from every setback. Remember, every expert was once a beginner, and every master was once a disaster. Success is not measured by the heights you reach, but by the obstacles you overcome to get there. It's about the daily choices you make, the habits you build, and the mindset you cultivate. True success comes from within, from the satisfaction of knowing you've given your best effort and stayed true to your values. The journey to success is rarely linear. It's filled with ups and downs, victories and defeats, moments of clarity and periods of confusion. What separates successful people from others is not the absence of failure, but their response to it. They view failures as learning opportunities, stepping stones rather than roadblocks. They understand that setbacks are temporary and that persistence is the key to breakthrough. Successful people also understand the importance of continuous learning and growth. They read books, attend seminars, seek mentors, and surround themselves with other successful individuals. They know that success is not a destination but a journey of constant improvement and adaptation. They set clear goals, create actionable plans, and take consistent action towards their objectives. They also understand the power of positive thinking and visualization. They see themselves achieving their goals before they actually do, and this mental rehearsal helps them stay motivated and focused. They practice gratitude daily, appreciating what they have while working towards what they want. Most importantly, successful people understand that true success includes helping others succeed as well. They share their knowledge, mentor others, and contribute to their communities. They know that success is sweeter when shared and that lifting others up ultimately lifts them higher too.",
                wordCount: 298,
                description: "Complete guide to achieving success in life and career"
            },
            {
                id: 3,
                title: "The Adventures of Learning: A Student's Journey",
                category: "books",
                difficulty: "beginner",
                author: "Educational Stories",
                text: "Once upon a time, in a small town surrounded by rolling hills and green meadows, there lived a young student named Sarah who had a burning desire to learn everything she could about the world around her. Every morning, she would wake up with excitement, knowing that each day would bring new discoveries and opportunities to expand her knowledge. Sarah's journey began when she was just seven years old, sitting in her first-grade classroom, watching her teacher write letters on the blackboard. The way the chalk moved across the dark surface, creating shapes that somehow represented sounds and words, seemed like magic to her young mind. She was fascinated by how these simple symbols could convey complex ideas and emotions. As Sarah grew older, her love for learning only intensified. She discovered that reading opened doors to countless worlds and adventures. Through books, she could travel to distant lands, meet fascinating characters, and experience things that would otherwise be impossible. She read about brave knights and clever princesses, about scientists making groundbreaking discoveries, and about ordinary people doing extraordinary things. Mathematics became another passion for Sarah. She loved the logical nature of numbers and the satisfaction of solving complex problems. Each equation was like a puzzle waiting to be solved, and each solution brought a sense of accomplishment that motivated her to tackle even more challenging problems. Science captivated her imagination with its endless possibilities and mysteries waiting to be unraveled. History taught Sarah about the people and events that shaped the world she lived in. She learned about ancient civilizations, great leaders, and important movements that changed the course of human history. Through studying the past, she gained a better understanding of the present and developed insights about the future. Sarah's teachers recognized her enthusiasm and encouraged her to pursue her interests. They provided her with additional resources, recommended books, and challenged her with advanced projects. Her parents supported her educational journey by creating a learning-friendly environment at home and celebrating her achievements, both big and small.",
                wordCount: 342,
                description: "An inspiring story about the joy of learning and education"
            },
            {
                id: 4,
                title: "The Digital Revolution: Technology's Impact on Society",
                category: "articles",
                difficulty: "expert",
                author: "Tech Insights",
                text: "The digital revolution has fundamentally transformed every aspect of human society, from how we communicate and work to how we learn, shop, and entertain ourselves. This transformation began in the latter half of the 20th century with the development of personal computers and has accelerated exponentially with the advent of the internet, smartphones, and artificial intelligence. The impact of this revolution extends far beyond mere convenience; it has reshaped social structures, economic systems, and even our understanding of privacy, identity, and human connection. In the realm of communication, digital technology has eliminated geographical barriers and made instant global communication possible. Social media platforms have created new forms of community and social interaction, while also raising concerns about echo chambers, misinformation, and the psychological effects of constant connectivity. The workplace has been revolutionized by remote work capabilities, digital collaboration tools, and automation technologies that are changing the nature of many jobs. Education has been transformed through online learning platforms, digital resources, and interactive technologies that make learning more accessible and personalized. The healthcare industry has benefited from electronic health records, telemedicine, and AI-powered diagnostic tools that improve patient outcomes and reduce costs. Commerce has shifted dramatically toward e-commerce platforms, digital payments, and data-driven marketing strategies that provide unprecedented insights into consumer behavior. However, this digital transformation has also created new challenges and inequalities. The digital divide separates those who have access to technology from those who don't, potentially exacerbating existing social and economic disparities. Privacy concerns have become paramount as companies collect vast amounts of personal data, and cybersecurity threats pose risks to individuals, businesses, and governments. The rapid pace of technological change has also created anxiety about job displacement and the need for continuous learning and adaptation. Artificial intelligence and machine learning are now at the forefront of the digital revolution, promising to automate complex tasks, provide personalized experiences, and solve problems that were previously intractable. These technologies are being applied in fields ranging from autonomous vehicles and smart cities to personalized medicine and climate change mitigation.",
                wordCount: 389,
                description: "Comprehensive analysis of technology's impact on modern society"
            },
            {
                id: 5,
                title: "The Art of Effective Communication",
                category: "articles",
                difficulty: "intermediate",
                author: "Communication Experts",
                text: "Effective communication is one of the most valuable skills a person can develop, yet it's something that many people struggle with throughout their lives. In our increasingly connected world, the ability to convey ideas clearly, listen actively, and build meaningful relationships through communication has become more important than ever. Whether you're presenting to a boardroom, having a difficult conversation with a family member, or simply trying to make new friends, your communication skills will largely determine your success and satisfaction in these interactions. The foundation of effective communication lies in understanding that it's not just about speaking or writing well; it's about creating a genuine connection with your audience and ensuring that your message is not only heard but truly understood. This requires developing several key skills: active listening, empathy, clarity of expression, and emotional intelligence. Active listening involves giving your full attention to the speaker, asking clarifying questions, and reflecting back what you've heard to ensure understanding. It's about being present in the moment and resisting the urge to formulate your response while the other person is still talking. Empathy allows you to understand and share the feelings of others, which helps you tailor your communication style to be more effective and compassionate. Clarity of expression means organizing your thoughts before speaking, using simple and direct language, and avoiding jargon or overly complex explanations that might confuse your audience. Emotional intelligence involves being aware of your own emotions and those of others, and using this awareness to guide your communication choices. In the digital age, communication has become more complex as we navigate multiple channels and platforms, each with its own conventions and expectations. Email, text messages, video calls, social media, and face-to-face conversations all require slightly different approaches and skills. The challenge is maintaining authenticity and building genuine connections across all these different mediums. Nonverbal communication also plays a crucial role in how our messages are received. Body language, facial expressions, tone of voice, and even the timing of our communications can significantly impact their effectiveness.",
                wordCount: 378,
                description: "Guide to developing strong communication skills"
            }
        ];
        
        this.initializeElements();
        this.bindEvents();
        this.loadLibrary();
        this.updateUserInfo();
    }

    initializeElements() {
        this.categoryFilter = document.getElementById('categoryFilter');
        this.difficultyFilter = document.getElementById('difficultyFilter');
        this.searchInput = document.getElementById('searchInput');
        this.libraryGrid = document.getElementById('libraryGrid');
        
        // Modal elements
        this.textModal = document.getElementById('textModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalCategory = document.getElementById('modalCategory');
        this.modalDifficulty = document.getElementById('modalDifficulty');
        this.modalLength = document.getElementById('modalLength');
        this.modalPreview = document.getElementById('modalPreview');
        this.closeModal = document.getElementById('closeModal');
        this.startTyping = document.getElementById('startTyping');
        this.addToFavorites = document.getElementById('addToFavorites');
        
        // Typing area elements
        this.typingArea = document.getElementById('typingArea');
        this.typingTitle = document.getElementById('typingTitle');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.backToLibrary = document.getElementById('backToLibrary');
        this.textDisplay = document.getElementById('textDisplay');
        this.textInput = document.getElementById('textInput');
        this.typingWpm = document.getElementById('typingWpm');
        this.typingAccuracy = document.getElementById('typingAccuracy');
        this.typingTimer = document.getElementById('typingTimer');
        this.typingProgress = document.getElementById('typingProgress');
        this.progressFill = document.getElementById('progressFill');
        
        // Results modal
        this.resultsModal = document.getElementById('resultsModal');
        this.closeResults = document.getElementById('closeResults');
        this.finalWpm = document.getElementById('finalWpm');
        this.finalAccuracy = document.getElementById('finalAccuracy');
        this.finalTime = document.getElementById('finalTime');
        this.finalChars = document.getElementById('finalChars');
        this.tryAgain = document.getElementById('tryAgain');
        this.nextText = document.getElementById('nextText');
        this.backToLibraryFromResults = document.getElementById('backToLibraryFromResults');
        
        // User elements
        this.userWelcome = document.getElementById('userWelcome');
        this.logoutBtn = document.getElementById('logoutBtn');
    }

    bindEvents() {
        // Filter events
        this.categoryFilter.addEventListener('change', () => this.filterLibrary());
        this.difficultyFilter.addEventListener('change', () => this.filterLibrary());
        this.searchInput.addEventListener('input', () => this.filterLibrary());
        
        // Modal events
        this.closeModal.addEventListener('click', () => this.hideModal());
        this.startTyping.addEventListener('click', () => this.startTypingPractice());
        this.addToFavorites.addEventListener('click', () => this.toggleFavorite());
        
        // Typing events
        this.pauseBtn.addEventListener('click', () => this.togglePause());
        this.resetBtn.addEventListener('click', () => this.resetTyping());
        this.backToLibrary.addEventListener('click', () => this.backToLibraryView());
        this.textInput.addEventListener('input', () => this.handleTypingInput());
        this.textInput.addEventListener('paste', (e) => e.preventDefault());
        
        // Results events
        this.closeResults.addEventListener('click', () => this.hideResults());
        this.tryAgain.addEventListener('click', () => this.restartTyping());
        this.nextText.addEventListener('click', () => this.loadNextText());
        this.backToLibraryFromResults.addEventListener('click', () => this.backToLibraryView());
        
        // User events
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

    loadLibrary() {
        this.renderLibrary(this.library);
    }

    filterLibrary() {
        const category = this.categoryFilter.value;
        const difficulty = this.difficultyFilter.value;
        const search = this.searchInput.value.toLowerCase();
        
        let filtered = this.library.filter(item => {
            const matchesCategory = category === 'all' || item.category === category;
            const matchesDifficulty = difficulty === 'all' || item.difficulty === difficulty;
            const matchesSearch = search === '' || 
                item.title.toLowerCase().includes(search) ||
                item.text.toLowerCase().includes(search) ||
                item.author.toLowerCase().includes(search);
            
            return matchesCategory && matchesDifficulty && matchesSearch;
        });
        
        this.renderLibrary(filtered);
    }

    renderLibrary(items) {
        this.libraryGrid.innerHTML = '';
        
        if (items.length === 0) {
            this.libraryGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 50px; color: #666;">
                    <h3>No texts found</h3>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            `;
            return;
        }
        
        items.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'library-item';
            itemEl.innerHTML = `
                <div class="library-item-header">
                    <h3>${item.title}</h3>
                    <button class="favorite-btn" data-id="${item.id}">🤍</button>
                </div>
                <div class="library-item-meta">
                    <span class="meta-tag category-${item.category}">${this.getCategoryIcon(item.category)} ${this.getCategoryName(item.category)}</span>
                    <span class="meta-tag difficulty-${item.difficulty}">${this.getDifficultyIcon(item.difficulty)} ${this.getDifficultyName(item.difficulty)}</span>
                </div>
                <div class="library-item-preview">
                    ${item.text.substring(0, 150)}${item.text.length > 150 ? '...' : ''}
                </div>
                <div class="library-item-footer">
                    <span class="word-count">${item.wordCount} words</span>
                    <small>by ${item.author}</small>
                </div>
            `;
            
            itemEl.addEventListener('click', (e) => {
                e.preventDefault();
                this.showTextPreview(item);
            });
            this.libraryGrid.appendChild(itemEl);
        });
    }

    getCategoryIcon(category) {
        const icons = {
            books: '📖',
            articles: '📰',
            quotes: '💭',
            programming: '💻',
            stories: '📚'
        };
        return icons[category] || '📄';
    }

    getCategoryName(category) {
        const names = {
            books: 'Books',
            articles: 'Articles',
            quotes: 'Quotes',
            programming: 'Programming',
            stories: 'Stories'
        };
        return names[category] || 'Other';
    }

    getDifficultyIcon(difficulty) {
        const icons = {
            beginner: '🟢',
            intermediate: '🟡',
            advanced: '🔴',
            expert: '⚫'
        };
        return icons[difficulty] || '⚪';
    }

    getDifficultyName(difficulty) {
        const names = {
            beginner: 'Beginner',
            intermediate: 'Intermediate',
            advanced: 'Advanced',
            expert: 'Expert'
        };
        return names[difficulty] || 'Unknown';
    }

    showTextPreview(item) {
        this.currentText = item;
        
        if (this.modalTitle) this.modalTitle.textContent = item.title;
        if (this.modalCategory) {
            this.modalCategory.textContent = `${this.getCategoryIcon(item.category)} ${this.getCategoryName(item.category)}`;
            this.modalCategory.className = `text-category category-${item.category}`;
        }
        if (this.modalDifficulty) {
            this.modalDifficulty.textContent = `${this.getDifficultyIcon(item.difficulty)} ${this.getDifficultyName(item.difficulty)}`;
            this.modalDifficulty.className = `text-difficulty difficulty-${item.difficulty}`;
        }
        if (this.modalLength) this.modalLength.textContent = `${item.wordCount} words`;
        if (this.modalPreview) this.modalPreview.textContent = item.text;
        
        if (this.textModal) {
            this.textModal.style.display = 'flex';
        }
    }

    hideModal() {
        if (this.textModal) {
            this.textModal.style.display = 'none';
        }
        this.currentText = null;
    }

    startTypingPractice() {
        if (!this.currentText) return;
        
        this.hideModal();
        this.typingArea.style.display = 'block';
        this.typingTitle.textContent = this.currentText.title;
        
        // Show the text properly formatted
        this.textDisplay.innerHTML = `
            <div class="typing-instruction">
                <h4>📝 ${this.currentText.title}</h4>
                <p><strong>Instructions:</strong> Type the text below exactly as shown. Focus on accuracy first, then speed.</p>
                <p><strong>Difficulty:</strong> ${this.getDifficultyName(this.currentText.difficulty)} | <strong>Length:</strong> ${this.currentText.wordCount} words</p>
            </div>
            <div class="typing-text-container">
                ${this.highlightText()}
            </div>
        `;
        
        this.textInput.value = '';
        this.textInput.disabled = false;
        this.textInput.focus();
        
        this.isTyping = false;
        this.startTime = null;
        
        // Reset all stats
        this.typingWpm.textContent = '0';
        this.typingAccuracy.textContent = '100%';
        this.typingTimer.textContent = '0:00';
        this.typingProgress.textContent = '0%';
        this.progressFill.style.width = '0%';
        
        this.typingArea.scrollIntoView({ behavior: 'smooth' });
    }

    highlightText() {
        if (!this.textInput || !this.currentText) return this.currentText?.text || '';
        
        const inputText = this.textInput.value;
        const targetText = this.currentText.text;
        let html = '';

        for (let i = 0; i < targetText.length; i++) {
            const char = targetText[i];
            
            if (i < inputText.length) {
                if (inputText[i] === char) {
                    html += `<span class="correct">${char}</span>`;
                } else {
                    html += `<span class="incorrect">${char}</span>`;
                }
            } else if (i === inputText.length) {
                html += `<span class="current">${char}</span>`;
            } else {
                html += char;
            }
        }

        return `<div class="typing-text">${html}</div>`;
    }

    handleTypingInput() {
        if (!this.currentText) return;
        
        if (!this.isTyping && this.textInput.value.length > 0) {
            this.isTyping = true;
            this.startTime = new Date();
            this.startTimer();
        }
        
        // Update the text display with highlighting
        const textContainer = this.textDisplay.querySelector('.typing-text-container');
        if (textContainer) {
            textContainer.innerHTML = this.highlightText();
        }
        
        this.updateTypingStats();
        
        if (this.textInput.value === this.currentText.text) {
            this.completeTyping();
        }
    }

    startTimer() {
        let seconds = 0;
        this.timer = setInterval(() => {
            seconds++;
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            this.typingTimer.textContent = `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    updateTypingStats() {
        if (!this.startTime) {
            this.typingWpm.textContent = '0';
            this.typingAccuracy.textContent = '100%';
            this.typingProgress.textContent = '0%';
            this.progressFill.style.width = '0%';
            return;
        }

        const currentTime = new Date();
        const timeElapsed = (currentTime - this.startTime) / 1000 / 60;
        const inputText = this.textInput.value;
        const targetText = this.currentText.text;
        
        const wordsTyped = inputText.trim().split(' ').length;
        const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
        this.typingWpm.textContent = wpm;
        
        let correctChars = 0;
        for (let i = 0; i < inputText.length && i < targetText.length; i++) {
            if (inputText[i] === targetText[i]) {
                correctChars++;
            }
        }
        const accuracy = inputText.length > 0 ? Math.round((correctChars / inputText.length) * 100) : 100;
        this.typingAccuracy.textContent = accuracy + '%';
        
        const progress = Math.round((inputText.length / targetText.length) * 100);
        this.typingProgress.textContent = progress + '%';
        this.progressFill.style.width = progress + '%';
    }

    completeTyping() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        this.textInput.disabled = true;
        
        const timeElapsed = (new Date() - this.startTime) / 1000;
        const inputText = this.textInput.value;
        const targetText = this.currentText.text;
        
        const wordsTyped = inputText.trim().split(' ').length;
        const finalWpm = Math.round(wordsTyped / (timeElapsed / 60));
        
        let correctChars = 0;
        for (let i = 0; i < inputText.length && i < targetText.length; i++) {
            if (inputText[i] === targetText[i]) {
                correctChars++;
            }
        }
        const finalAccuracy = Math.round((correctChars / targetText.length) * 100);
        
        // Calculate level and grade
        const level = this.calculateLevel(finalWpm, finalAccuracy);
        const grade = this.calculateGrade(finalWpm, finalAccuracy);
        
        this.finalWpm.textContent = finalWpm;
        this.finalAccuracy.textContent = finalAccuracy + '%';
        this.finalTime.textContent = this.typingTimer.textContent;
        this.finalChars.textContent = targetText.length;
        
        // Show additional results
        const resultsContent = this.resultsModal.querySelector('.results-content');
        if (resultsContent) {
            resultsContent.innerHTML = `
                <div class="results-stats">
                    <div class="result-item">
                        <span class="result-label">Final WPM:</span>
                        <span class="result-value">${finalWpm}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Accuracy:</span>
                        <span class="result-value">${finalAccuracy}%</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Time Taken:</span>
                        <span class="result-value">${this.typingTimer.textContent}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Characters:</span>
                        <span class="result-value">${targetText.length}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Level:</span>
                        <span class="result-value level-${level.toLowerCase()}">${level}</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">Grade:</span>
                        <span class="result-value grade-${grade.toLowerCase()}">${grade}</span>
                    </div>
                </div>
                <div class="performance-analysis">
                    <h4>📊 Performance Analysis</h4>
                    <p>${this.getPerformanceMessage(finalWpm, finalAccuracy)}</p>
                </div>
                <div class="results-actions">
                    <button id="tryAgain" class="action-btn">🔄 Try Again</button>
                    <button id="nextText" class="action-btn">➡️ Next Text</button>
                    <button id="backToLibraryFromResults" class="action-btn">📚 Back to Library</button>
                </div>
            `;
            
            // Re-bind events
            document.getElementById('tryAgain').addEventListener('click', () => this.restartTyping());
            document.getElementById('nextText').addEventListener('click', () => this.loadNextText());
            document.getElementById('backToLibraryFromResults').addEventListener('click', () => this.backToLibraryView());
        }
        
        if (this.currentUser) {
            this.updateUserStats(finalWpm, finalAccuracy, timeElapsed);
        }
        
        this.resultsModal.style.display = 'flex';
    }

    updateUserStats(wpm, accuracy, timeSpent) {
        if (!this.currentUser) return;
        
        this.currentUser.stats.testsCompleted++;
        this.currentUser.stats.totalTime += Math.round(timeSpent / 60);
        
        if (wpm > this.currentUser.stats.bestWpm) {
            this.currentUser.stats.bestWpm = wpm;
        }
        
        const totalAccuracy = this.currentUser.stats.avgAccuracy * (this.currentUser.stats.testsCompleted - 1) + accuracy;
        this.currentUser.stats.avgAccuracy = Math.round(totalAccuracy / this.currentUser.stats.testsCompleted);
        
        const xpGained = Math.floor(wpm / 10) + Math.floor(accuracy / 10);
        this.currentUser.experience += xpGained;
        this.currentUser.level = Math.floor(this.currentUser.experience / 100) + 1;
        
        this.currentUser.progressHistory.push({
            date: new Date().toISOString().split('T')[0],
            wpm: wpm,
            accuracy: accuracy
        });
        
        if (this.currentUser.progressHistory.length > 30) {
            this.currentUser.progressHistory = this.currentUser.progressHistory.slice(-30);
        }
        
        localStorage.setItem('typingMasterUser', JSON.stringify(this.currentUser));
        
        const users = JSON.parse(localStorage.getItem('typingMasterUsers') || '{}');
        users[this.currentUser.username.toLowerCase()] = this.currentUser;
        localStorage.setItem('typingMasterUsers', JSON.stringify(users));
    }

    hideResults() {
        this.resultsModal.style.display = 'none';
    }

    restartTyping() {
        this.hideResults();
        this.resetTyping();
    }

    resetTyping() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        
        this.isTyping = false;
        this.startTime = null;
        this.textInput.value = '';
        this.textInput.disabled = false;
        this.typingTimer.textContent = '0:00';
        
        this.textDisplay.innerHTML = this.highlightText();
        this.updateTypingStats();
        this.textInput.focus();
    }

    loadNextText() {
        this.hideResults();
        const currentIndex = this.library.findIndex(item => item.id === this.currentText.id);
        const nextIndex = (currentIndex + 1) % this.library.length;
        this.currentText = this.library[nextIndex];
        this.startTypingPractice();
    }

    backToLibraryView() {
        this.typingArea.style.display = 'none';
        this.hideResults();
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        this.isTyping = false;
        this.currentText = null;
    }

    togglePause() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
            this.pauseBtn.innerHTML = '▶️ Resume';
            this.textInput.disabled = true;
        } else if (this.isTyping) {
            this.startTimer();
            this.pauseBtn.innerHTML = '⏸️ Pause';
            this.textInput.disabled = false;
            this.textInput.focus();
        }
    }

    toggleFavorite() {
        const btn = this.addToFavorites;
        if (btn.textContent.includes('🤍')) {
            btn.innerHTML = '❤️ Remove from Favorites';
        } else {
            btn.innerHTML = '🤍 Add to Favorites';
        }
    }

    calculateLevel(wpm, accuracy) {
        if (wpm >= 80 && accuracy >= 95) return 'EXPERT';
        if (wpm >= 60 && accuracy >= 90) return 'ADVANCED';
        if (wpm >= 40 && accuracy >= 85) return 'INTERMEDIATE';
        if (wpm >= 20 && accuracy >= 80) return 'BEGINNER';
        return 'NOVICE';
    }
    
    calculateGrade(wpm, accuracy) {
        const score = (wpm * 0.6) + (accuracy * 0.4);
        if (score >= 90) return 'A+';
        if (score >= 85) return 'A';
        if (score >= 80) return 'B+';
        if (score >= 75) return 'B';
        if (score >= 70) return 'C+';
        if (score >= 65) return 'C';
        if (score >= 60) return 'D';
        return 'F';
    }
    
    getPerformanceMessage(wpm, accuracy) {
        if (wpm >= 80 && accuracy >= 95) {
            return '🏆 Outstanding! You\'re typing at professional level with excellent accuracy.';
        } else if (wpm >= 60 && accuracy >= 90) {
            return '🎉 Great job! You\'re an advanced typist. Keep practicing to reach expert level.';
        } else if (wpm >= 40 && accuracy >= 85) {
            return '🚀 Good progress! You\'re at intermediate level. Focus on increasing speed while maintaining accuracy.';
        } else if (wpm >= 20 && accuracy >= 80) {
            return '💪 Keep practicing! You\'re building good fundamentals. Focus on accuracy first, then speed.';
        } else {
            return '🎯 Don\'t give up! Practice regularly and focus on proper finger placement. Accuracy is more important than speed.';
        }
    }

    logout() {
        localStorage.removeItem('typingMasterUser');
        window.location.href = 'index.html';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TypingLibrary();
});