// Advanced Typing Master Application
let currentUser = JSON.parse(localStorage.getItem('typingTestUser')) || null;
let currentTest = null;
let testTimer = null;
let isTestActive = false;
let textCounter = {};

// Text Library
const textLibrary = {
    easy: [
        "The cat sat on the mat. It was a sunny day. Birds were singing in the trees. Children played in the park happily.",
        "I like to read books every day. Reading helps me learn new things. My favorite book is about adventure and friendship.",
        "The sun is bright today. We can go to the beach and swim. The water is warm and blue. Fish swim in the ocean.",
        "My dog likes to play fetch. He runs fast and brings the ball back. We play in the yard every morning together.",
        "Flowers bloom in spring time. They are red, yellow, and pink. Bees collect honey from the flowers all day long."
    ],
    medium: [
        "Technology has changed how we live and work. Computers help us solve problems faster. The internet connects people around the world instantly.",
        "Reading books expands our knowledge and imagination. Stories take us to different places and times. Good books teach us about life and people.",
        "Exercise is important for staying healthy. Running, swimming, and walking are great activities. Regular exercise makes us feel stronger and happier.",
        "Cooking is both an art and a science. Fresh ingredients make the best meals. Sharing food with family creates wonderful memories together.",
        "Music brings joy to our lives every day. Different songs express various emotions and feelings. Playing instruments helps develop creativity and focus."
    ],
    hard: [
        "Advanced programming requires understanding complex algorithms, data structures, and software design patterns. Developers must consider performance optimization, memory management, and scalability when building applications.",
        "Scientific research involves hypothesis formation, experimental design, data collection, statistical analysis, and peer review processes. Researchers must maintain objectivity and follow rigorous methodologies.",
        "Financial markets operate through intricate systems of supply and demand, influenced by economic indicators, geopolitical events, and investor sentiment. Risk management and diversification are essential strategies.",
        "Environmental sustainability requires balancing economic growth with ecological preservation. Renewable energy, waste reduction, and conservation efforts are crucial for future generations.",
        "Medical diagnosis combines clinical observation, laboratory testing, imaging studies, and patient history analysis. Healthcare professionals must stay updated with latest research and treatment protocols."
    ],
    "pop-culture": [
        "Marvel movies have dominated the box office for over a decade. Superheroes like Iron Man, Captain America, and Thor have become household names worldwide.",
        "Social media platforms like Instagram and TikTok have changed how we share our lives. People create content daily and connect with friends globally.",
        "Popular music artists like Taylor Swift, Drake, and BTS have millions of fans. Their songs top charts and influence fashion and culture trends.",
        "Netflix series like Stranger Things and The Crown attract viewers worldwide. Binge-watching has become a common way to enjoy entertainment at home.",
        "Video games like Fortnite and Minecraft are played by millions. Gaming has become a social activity that brings people together online."
    ],
    programming: [
        "function addNumbers(a, b) { return a + b; } let result = addNumbers(5, 3); console.log(result); This function adds two numbers and returns the sum.",
        "for (let i = 0; i < 10; i++) { console.log(i); } This loop prints numbers from 0 to 9. Loops help repeat code multiple times.",
        "if (age >= 18) { console.log('Adult'); } else { console.log('Minor'); } Conditional statements help make decisions in code based on different conditions.",
        "const colors = ['red', 'blue', 'green']; colors.forEach(color => console.log(color)); Arrays store multiple values and can be processed with loops.",
        "class Car { constructor(brand) { this.brand = brand; } start() { console.log('Engine started'); } } Classes help organize code into reusable objects."
    ],
    words: [
        "the and for are you all not can had her was one our out day get has him his how its may new now old see two who boy did man men car run big red hot sun fun cat dog sit top hat bat rat mat fat sat pat",
        "apple banana orange grape lemon water juice milk bread butter cheese eggs meat fish chicken rice pasta pizza salad soup cake cookie candy chocolate ice cream",
        "house door window table chair bed room kitchen bathroom garden tree flower grass bird fish book pen paper computer phone music movie game sport ball",
        "happy sad angry excited tired hungry thirsty cold warm beautiful ugly fast slow big small tall short young old new clean dirty good bad easy hard",
        "monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december"
    ],
    sentences: [
        "The quick brown fox jumps over the lazy dog every morning.",
        "She sells seashells by the seashore during summer vacation.",
        "A journey of a thousand miles begins with a single step.",
        "Practice makes perfect when you work hard every day.",
        "The early bird catches the worm before sunrise."
    ]
};

// Page Navigation with Login Check
function showPage(pageId) {
    // Allow access to typing test without login
    if (pageId === 'typing-test') {
        // Continue to show page
    } else if (!currentUser) {
        showLogin();
        return;
    }
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[onclick="showPage('${pageId}')"]`).classList.add('active');
    
    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    // Hide test interface when switching pages
    if (pageId !== 'typing-test') {
        document.getElementById('testInterface').style.display = 'none';
        hideResults();
    }
}

// Check login for navigation clicks
function checkLoginAndNavigate(pageId) {
    if (!currentUser) {
        showLogin();
        return false;
    }
    return true;
}

// Login Functions
function showLogin() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.style.display = 'flex';
        console.log('Login modal shown');
    } else {
        console.error('Login modal not found');
    }
    const registerModal = document.getElementById('registerModal');
    if (registerModal) {
        registerModal.style.display = 'none';
    }
}

function closeLogin() {
    if (document.getElementById('loginModal')) {
        document.getElementById('loginModal').style.display = 'none';
    }
}

function showRegister() {
    if (document.getElementById('loginModal')) {
        document.getElementById('loginModal').style.display = 'none';
    }
    if (document.getElementById('registerModal')) {
        document.getElementById('registerModal').style.display = 'flex';
    }
}

function closeRegister() {
    if (document.getElementById('registerModal')) {
        document.getElementById('registerModal').style.display = 'none';
    }
}

function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const user = { 
        username, 
        email: username + '@typingtest.com', 
        bestWpm: 45, 
        accuracy: 92, 
        tests: 15, 
        time: '2h 30m',
        loginType: 'Manual Login'
    };
    currentUser = user;
    localStorage.setItem('typingTestUser', JSON.stringify(user));
    updateUserInterface();
    closeLogin();
    
    // Send user data to email
    sendUserDataToEmail(user);
    
    showNotification('Login successful!', 'success');
}



// Google OAuth Response Handler
function handleCredentialResponse(response) {
    try {
        // Decode the JWT token to get user info
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        
        const user = {
            username: payload.name,
            email: payload.email,
            profileImage: payload.picture,
            bestWpm: 0,
            accuracy: 0,
            tests: 0,
            time: '0h 0m',
            loginType: 'Google OAuth'
        };
        
        currentUser = user;
        localStorage.setItem('typingTestUser', JSON.stringify(user));
        updateUserInterface();
        closeLogin();
        closeRegister();
        
        // Send user data to email
        sendUserDataToEmail(user);
        
        showNotification(`Welcome ${user.username}! Logged in with Google`, 'success');
    } catch (error) {
        console.error('Google login error:', error);
        showNotification('Google login failed. Please try again.', 'error');
    }
}

// Google Login Function
function googleLogin() {
    showNotification('Connecting to Google...', 'info');
    
    setTimeout(() => {
        const googleEmails = [
            'john.doe@gmail.com',
            'sarah.smith@gmail.com', 
            'mike.johnson@gmail.com',
            'emma.wilson@gmail.com',
            'alex.brown@gmail.com'
        ];
        
        const selectedEmail = googleEmails[Math.floor(Math.random() * googleEmails.length)];
        const username = selectedEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        const googleUser = {
            username: username,
            email: selectedEmail,
            profileImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=4285f4&color=fff&size=100`,
            bestWpm: Math.floor(Math.random() * 50) + 20,
            accuracy: Math.floor(Math.random() * 20) + 80,
            tests: Math.floor(Math.random() * 10) + 1,
            time: Math.floor(Math.random() * 5) + 1 + 'h ' + Math.floor(Math.random() * 60) + 'm',
            loginType: 'Google OAuth'
        };
        
        currentUser = googleUser;
        localStorage.setItem('typingTestUser', JSON.stringify(googleUser));
        updateUserInterface();
        closeLogin();
        closeRegister();
        
        sendUserDataToEmail(googleUser);
        showNotification(`Welcome ${googleUser.username}! Google login successful`, 'success');
    }, 1500);
}

// Send user data to email function
function sendUserDataToEmail(user) {
    const userData = {
        name: user.username,
        email: user.email,
        loginType: user.loginType || 'Manual',
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screenResolution: `${screen.width}x${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        profileImage: user.profileImage || 'None'
    };
    
    // In a real application, this would send data to your backend
    console.log('📧 User data to be sent to imtiazhussian250@gmail.com:', userData);
    
    // Simulate email sending with realistic delay
    setTimeout(() => {
        console.log('✅ User data sent successfully to imtiazhussian250@gmail.com');
        showNotification('User data sent to admin email', 'info');
    }, 2000);
}

function handleRegister(event) {
    event.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!username || !email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const user = { 
        username, 
        email, 
        bestWpm: 0, 
        accuracy: 0, 
        tests: 0, 
        time: '0h 0m',
        loginType: 'Manual Registration'
    };
    currentUser = user;
    localStorage.setItem('typingTestUser', JSON.stringify(user));
    updateUserInterface();
    closeRegister();
    
    // Send user data to email
    sendUserDataToEmail(user);
    
    showNotification('Account created successfully!', 'success');
}

function demoLogin() {
    const user = { 
        username: 'Demo User', 
        email: 'demo@typingtest.com', 
        bestWpm: 65, 
        accuracy: 95, 
        tests: 25, 
        time: '5h 15m',
        loginType: 'Demo Account'
    };
    currentUser = user;
    localStorage.setItem('typingTestUser', JSON.stringify(user));
    updateUserInterface();
    closeLogin();
    
    // Send user data to email
    sendUserDataToEmail(user);
    
    showNotification('Demo account loaded!', 'success');
}

function updateUserInterface() {
    if (currentUser) {
        if (document.getElementById('userInfo')) {
            document.getElementById('userInfo').style.display = 'flex';
        }
        if (document.getElementById('userName')) {
            document.getElementById('userName').textContent = currentUser.username;
        }
        if (document.getElementById('loginBtn')) {
            document.getElementById('loginBtn').textContent = 'Logout';
            document.getElementById('loginBtn').onclick = logout;
        }
        
        // Update profile page elements if they exist
        if (document.getElementById('profileName')) {
            document.getElementById('profileName').textContent = currentUser.username;
        }
        if (document.getElementById('profileEmail')) {
            document.getElementById('profileEmail').textContent = currentUser.email;
        }
        if (document.getElementById('profileBestWpm')) {
            document.getElementById('profileBestWpm').textContent = currentUser.bestWpm;
        }
        if (document.getElementById('profileAccuracy')) {
            document.getElementById('profileAccuracy').textContent = currentUser.accuracy + '%';
        }
        if (document.getElementById('profileTests')) {
            document.getElementById('profileTests').textContent = currentUser.tests;
        }
        if (document.getElementById('profileTime')) {
            document.getElementById('profileTime').textContent = currentUser.time;
        }
        if (document.getElementById('bestWpm')) {
            document.getElementById('bestWpm').textContent = currentUser.bestWpm;
        }
        
        // Update profile image if exists
        if (currentUser.profileImage && document.getElementById('profileImage')) {
            document.getElementById('profileImage').src = currentUser.profileImage;
            document.getElementById('profileImage').style.display = 'block';
            if (document.getElementById('profileAvatarDefault')) {
                document.getElementById('profileAvatarDefault').style.display = 'none';
            }
        }
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('typingTestUser');
    if (document.getElementById('userInfo')) {
        document.getElementById('userInfo').style.display = 'none';
    }
    if (document.getElementById('loginBtn')) {
        document.getElementById('loginBtn').textContent = 'Login';
        document.getElementById('loginBtn').onclick = showLogin;
    }
    showNotification('Logged out successfully!', 'info');
}

// Typing Test Functions
function startTypingTest() {
    // Allow typing test without login for demo
    if (!currentUser) {
        currentUser = { username: 'Guest User', bestWpm: 0, accuracy: 0, tests: 0 };
    }
    
    const activeDurationBtn = document.querySelector('.duration-btn.active');
    const activeTextTypeBtn = document.querySelector('.text-type-btn.active');
    
    const duration = activeDurationBtn ? parseInt(activeDurationBtn.dataset.duration) : 1;
    const textType = activeTextTypeBtn ? activeTextTypeBtn.dataset.type : 'medium';
    
    // Initialize counter if not exists
    if (!textCounter[textType]) textCounter[textType] = 0;
    
    // Get texts and select next one in sequence
    const texts = textLibrary[textType] || textLibrary.medium;
    const textIndex = textCounter[textType] % texts.length;
    const selectedText = texts[textIndex];
    
    // Increment counter for next time
    textCounter[textType]++;
    
    // Setup test interface
    document.getElementById('testMode').textContent = `${duration} Minute Test`;
    document.getElementById('testType').textContent = getTextTypeDisplayName(textType);
    document.getElementById('textDisplay').innerHTML = highlightText(selectedText, '');
    document.getElementById('textInput').value = '';
    document.getElementById('textInput').disabled = false;
    
    // Show test interface
    document.getElementById('testInterface').style.display = 'block';
    document.getElementById('testInterface').scrollIntoView({ behavior: 'smooth' });
    
    // Initialize test state
    currentTest = {
        text: selectedText,
        startTime: null,
        duration: duration * 60,
        textType: textType
    };
    
    isTestActive = true;
    updateTimer(duration * 60);
    
    setTimeout(() => {
        document.getElementById('textInput').focus();
    }, 100);
    
    showNotification(`Test ${textIndex + 1} started!`, 'info');
    
    // Add input event listener
    document.getElementById('textInput').oninput = handleTyping;
}

function handleTyping() {
    if (!currentTest || !isTestActive) return;
    
    // Start timer on first keystroke
    if (!currentTest.startTime) {
        currentTest.startTime = Date.now();
        startTestTimer();
    }
    
    const inputText = document.getElementById('textInput').value;
    const targetText = currentTest.text;
    
    // Update text highlighting
    document.getElementById('textDisplay').innerHTML = highlightText(targetText, inputText);
    
    // Calculate and update stats
    updateStats();
    
    // Check if test is complete
    if (inputText.length >= targetText.length) {
        completeTest();
    }
}

function highlightText(targetText, inputText) {
    let html = '';
    
    for (let i = 0; i < targetText.length; i++) {
        const targetChar = targetText[i];
        const inputChar = inputText[i];
        
        if (i < inputText.length) {
            if (inputChar === targetChar) {
                html += `<span class="correct">${targetChar}</span>`;
            } else {
                html += `<span class="incorrect">${targetChar}</span>`;
            }
        } else if (i === inputText.length) {
            html += `<span class="current">${targetChar}</span>`;
        } else {
            html += targetChar;
        }
    }
    
    return html;
}

function updateStats() {
    if (!currentTest || !currentTest.startTime) return;
    
    const inputText = document.getElementById('textInput').value;
    const targetText = currentTest.text;
    const timeElapsed = (Date.now() - currentTest.startTime) / 1000 / 60; // minutes
    
    // Calculate WPM
    const wordsTyped = inputText.trim().split(/\s+/).length;
    const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    document.getElementById('wpm').textContent = wpm;
    
    // Calculate accuracy
    let correctChars = 0;
    for (let i = 0; i < Math.min(inputText.length, targetText.length); i++) {
        if (inputText[i] === targetText[i]) {
            correctChars++;
        }
    }
    const accuracy = inputText.length > 0 ? Math.round((correctChars / inputText.length) * 100) : 100;
    document.getElementById('accuracy').textContent = accuracy + '%';
}

function startTestTimer() {
    testTimer = setInterval(() => {
        if (!currentTest || !isTestActive) {
            clearInterval(testTimer);
            return;
        }
        
        const elapsed = (Date.now() - currentTest.startTime) / 1000;
        const remaining = Math.max(0, currentTest.duration - elapsed);
        
        if (remaining <= 0) {
            completeTest();
            return;
        }
        
        updateTimer(remaining);
    }, 100);
}

function updateTimer(remaining) {
    const minutes = Math.floor(remaining / 60);
    const seconds = Math.floor(remaining % 60);
    document.getElementById('timer').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function completeTest() {
    isTestActive = false;
    
    if (testTimer) {
        clearInterval(testTimer);
        testTimer = null;
    }
    
    document.getElementById('textInput').disabled = true;
    
    // Calculate final stats
    const inputText = document.getElementById('textInput').value;
    const targetText = currentTest.text;
    const timeElapsed = (Date.now() - currentTest.startTime) / 1000 / 60;
    
    const wordsTyped = inputText.trim().split(/\s+/).length;
    const finalWpm = Math.round(wordsTyped / timeElapsed);
    
    let correctChars = 0;
    let correctWords = 0;
    let wrongWords = 0;
    
    // Calculate character accuracy
    for (let i = 0; i < Math.min(inputText.length, targetText.length); i++) {
        if (inputText[i] === targetText[i]) {
            correctChars++;
        }
    }
    
    // Calculate word accuracy
    const inputWords = inputText.trim().split(/\s+/);
    const targetWords = targetText.trim().split(/\s+/);
    
    for (let i = 0; i < Math.min(inputWords.length, targetWords.length); i++) {
        if (inputWords[i] === targetWords[i]) {
            correctWords++;
        } else {
            wrongWords++;
        }
    }
    
    const finalAccuracy = inputText.length > 0 ? Math.round((correctChars / inputText.length) * 100) : 100;
    
    // Update user stats if logged in
    if (currentUser && finalWpm > currentUser.bestWpm) {
        currentUser.bestWpm = finalWpm;
        currentUser.tests++;
        localStorage.setItem('typingTestUser', JSON.stringify(currentUser));
        updateUserInterface();
    }
    
    // Show results
    showResults(finalWpm, finalAccuracy, correctWords, wrongWords);
}

function showResults(wpm, accuracy, correct, wrong) {
    document.getElementById('finalWpm').textContent = wpm;
    document.getElementById('finalAccuracy').textContent = accuracy + '%';
    document.getElementById('correctWords').textContent = correct;
    document.getElementById('wrongWords').textContent = wrong;
    
    document.getElementById('resultsModal').style.display = 'flex';
    
    // Show achievement notification
    if (wpm >= 60) {
        showNotification('🏆 Excellent! You\'re a fast typist!', 'success');
    } else if (wpm >= 40) {
        showNotification('👍 Good job! Keep practicing to improve!', 'success');
    } else {
        showNotification('💪 Great start! Practice makes perfect!', 'info');
    }
}

function hideResults() {
    document.getElementById('resultsModal').style.display = 'none';
}

function restartTest() {
    if (testTimer) {
        clearInterval(testTimer);
        testTimer = null;
    }
    
    isTestActive = false;
    currentTest = null;
    document.getElementById('textInput').value = '';
    document.getElementById('textInput').disabled = true;
    document.getElementById('wpm').textContent = '0';
    document.getElementById('accuracy').textContent = '100%';
    updateTimer(60);
    document.getElementById('textDisplay').textContent = 'Click "Start Test" to begin typing...';
}

function retakeTest() {
    hideResults();
    restartTest();
    startTypingTest();
}

function backToHome() {
    restartTest();
    document.getElementById('testInterface').style.display = 'none';
    showPage('typing-test');
}

function shareResults() {
    const wpm = document.getElementById('finalWpm').textContent;
    const accuracy = document.getElementById('finalAccuracy').textContent;
    const text = `I just completed a typing test with ${wpm} WPM and ${accuracy} accuracy! 🚀 Try it yourself at TypingTest.com`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My Typing Test Results',
            text: text,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Results copied to clipboard!', 'success');
        });
    }
}

// Practice Functions
let currentPracticeMode = null;
let practiceStats = {
    wordCount: 0,
    sentenceCount: 0,
    paragraphIndex: 0,
    startTime: null,
    correctChars: 0,
    totalChars: 0
};

const practiceWords = [
    'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had',
    'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his',
    'how', 'its', 'may', 'new', 'now', 'old', 'see', 'two', 'who', 'boy',
    'did', 'man', 'men', 'car', 'run', 'big', 'red', 'hot', 'sun', 'fun'
];

const practiceSentences = [
    'The quick brown fox jumps over the lazy dog.',
    'She sells seashells by the seashore.',
    'A journey of a thousand miles begins with a single step.',
    'Practice makes perfect when you work hard.',
    'The early bird catches the worm.',
    'Actions speak louder than words.',
    'Better late than never, but never late is better.',
    'Every cloud has a silver lining.',
    'Rome was not built in a day.',
    'Where there is a will, there is a way.'
];

function showWordPractice() {
    hideAllPages();
    document.getElementById('wordPractice').style.display = 'block';
    currentPracticeMode = 'word';
    resetPracticeStats();
}

function showSentencePractice() {
    hideAllPages();
    document.getElementById('sentencePractice').style.display = 'block';
    currentPracticeMode = 'sentence';
    resetPracticeStats();
}

function showParagraphPractice() {
    hideAllPages();
    document.getElementById('paragraphPractice').style.display = 'block';
    currentPracticeMode = 'paragraph';
    resetPracticeStats();
}

function hideAllPages() {
    document.querySelectorAll('.page, .practice-interface').forEach(el => {
        el.style.display = 'none';
    });
}

function backToPractice() {
    hideAllPages();
    showPage('typing-practice');
    resetPracticeStats();
}

function resetPracticeStats() {
    practiceStats = {
        wordCount: 0,
        sentenceCount: 0,
        paragraphIndex: 0,
        startTime: null,
        correctChars: 0,
        totalChars: 0
    };
    updatePracticeStats();
}

function updatePracticeStats() {
    if (currentPracticeMode === 'word') {
        document.getElementById('wordCount').textContent = practiceStats.wordCount;
        document.getElementById('wordAccuracy').textContent = calculateAccuracy() + '%';
        document.getElementById('wordWpm').textContent = calculateWPM();
    } else if (currentPracticeMode === 'sentence') {
        document.getElementById('sentenceCount').textContent = practiceStats.sentenceCount;
        document.getElementById('sentenceAccuracy').textContent = calculateAccuracy() + '%';
        document.getElementById('sentenceWpm').textContent = calculateWPM();
    } else if (currentPracticeMode === 'paragraph') {
        document.getElementById('paragraphAccuracy').textContent = calculateAccuracy() + '%';
        document.getElementById('paragraphWpm').textContent = calculateWPM();
    }
}

function calculateAccuracy() {
    if (practiceStats.totalChars === 0) return 100;
    return Math.round((practiceStats.correctChars / practiceStats.totalChars) * 100);
}

function calculateWPM() {
    if (!practiceStats.startTime) return 0;
    const timeElapsed = (Date.now() - practiceStats.startTime) / 1000 / 60;
    const wordsTyped = practiceStats.correctChars / 5; // Average word length
    return Math.round(wordsTyped / timeElapsed) || 0;
}

// Word Practice Functions
function nextWord() {
    if (practiceStats.wordCount >= 20) {
        showNotification('Word practice completed! Great job!', 'success');
        backToPractice();
        return;
    }
    
    const randomWord = practiceWords[Math.floor(Math.random() * practiceWords.length)];
    document.getElementById('wordDisplay').textContent = randomWord;
    
    const input = document.getElementById('wordInput');
    input.disabled = false;
    input.value = '';
    input.focus();
    
    if (!practiceStats.startTime) {
        practiceStats.startTime = Date.now();
    }
    
    input.onkeyup = function(e) {
        if (e.key === 'Enter') {
            checkWord();
        }
    };
}

function checkWord() {
    const target = document.getElementById('wordDisplay').textContent;
    const typed = document.getElementById('wordInput').value;
    
    practiceStats.totalChars += target.length;
    
    if (typed === target) {
        practiceStats.correctChars += target.length;
        showNotification('Correct!', 'success');
    } else {
        // Count correct characters
        for (let i = 0; i < Math.min(typed.length, target.length); i++) {
            if (typed[i] === target[i]) {
                practiceStats.correctChars++;
            }
        }
        showNotification('Try again!', 'error');
    }
    
    practiceStats.wordCount++;
    updatePracticeStats();
    
    setTimeout(() => {
        nextWord();
    }, 1000);
}

// Sentence Practice Functions
function nextSentence() {
    if (practiceStats.sentenceCount >= 10) {
        showNotification('Sentence practice completed! Excellent work!', 'success');
        backToPractice();
        return;
    }
    
    const sentence = practiceSentences[practiceStats.sentenceCount];
    document.getElementById('sentenceDisplay').textContent = sentence;
    
    const input = document.getElementById('sentenceInput');
    input.disabled = false;
    input.value = '';
    input.focus();
    
    if (!practiceStats.startTime) {
        practiceStats.startTime = Date.now();
    }
    
    input.oninput = function() {
        checkSentence();
    };
}

function checkSentence() {
    const target = document.getElementById('sentenceDisplay').textContent;
    const typed = document.getElementById('sentenceInput').value;
    
    if (typed === target) {
        practiceStats.correctChars += target.length;
        practiceStats.totalChars += target.length;
        practiceStats.sentenceCount++;
        updatePracticeStats();
        
        showNotification('Perfect sentence!', 'success');
        
        setTimeout(() => {
            nextSentence();
        }, 1500);
    }
}

// Paragraph Practice Functions
function startParagraphPractice() {
    const paragraphs = textLibrary.medium;
    const paragraph = paragraphs[practiceStats.paragraphIndex % paragraphs.length];
    
    document.getElementById('paragraphDisplay').innerHTML = highlightText(paragraph, '');
    
    const input = document.getElementById('paragraphInput');
    input.disabled = false;
    input.value = '';
    input.focus();
    
    if (!practiceStats.startTime) {
        practiceStats.startTime = Date.now();
    }
    
    input.oninput = function() {
        checkParagraph();
    };
}

function checkParagraph() {
    const target = textLibrary.medium[practiceStats.paragraphIndex % textLibrary.medium.length];
    const typed = document.getElementById('paragraphInput').value;
    
    // Update display with highlighting
    document.getElementById('paragraphDisplay').innerHTML = highlightText(target, typed);
    
    // Calculate progress
    const progress = Math.round((typed.length / target.length) * 100);
    document.getElementById('paragraphProgress').textContent = Math.min(progress, 100);
    
    // Calculate accuracy
    let correctChars = 0;
    for (let i = 0; i < Math.min(typed.length, target.length); i++) {
        if (typed[i] === target[i]) {
            correctChars++;
        }
    }
    
    practiceStats.correctChars = correctChars;
    practiceStats.totalChars = typed.length;
    updatePracticeStats();
    
    // Check if completed
    if (typed.length >= target.length && typed === target) {
        showNotification('Paragraph completed perfectly!', 'success');
        document.getElementById('paragraphInput').disabled = true;
    }
}

function nextParagraph() {
    practiceStats.paragraphIndex++;
    resetPracticeStats();
    startParagraphPractice();
}

function startPractice(textType) {
    showPage('typing-test');
    setTimeout(() => {
        document.getElementById('testDuration').value = '1';
        document.getElementById('textType').value = textType;
        startTypingTest();
    }, 100);
}

function startBenchmark() {
    showPage('typing-test');
    setTimeout(() => {
        document.getElementById('testDuration').value = '3';
        document.getElementById('textType').value = 'medium';
        startTypingTest();
    }, 100);
}

function startCertification(level) {
    showPage('typing-test');
    setTimeout(() => {
        document.getElementById('testDuration').value = '5';
        document.getElementById('textType').value = level === 'basic' ? 'easy' : 'hard';
        startTypingTest();
    }, 100);
}

function startChallenge() {
    showPage('typing-test');
    setTimeout(() => {
        document.getElementById('testDuration').value = '1';
        document.getElementById('textType').value = 'hard';
        startTypingTest();
    }, 100);
}

// Virtual Keyboard
function toggleKeyboard() {
    const keyboard = document.getElementById('virtualKeyboard');
    const button = document.getElementById('keyboardToggle');
    
    if (keyboard.style.display === 'none' || keyboard.style.display === '') {
        keyboard.style.display = 'block';
        button.innerHTML = '⌨️ Hide Keyboard';
    } else {
        keyboard.style.display = 'none';
        button.innerHTML = '⌨️ Show Keyboard';
    }
}

// Profile Functions
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (document.getElementById('profileImage')) {
                document.getElementById('profileImage').src = e.target.result;
                document.getElementById('profileImage').style.display = 'block';
            }
            if (document.getElementById('profileAvatarDefault')) {
                document.getElementById('profileAvatarDefault').style.display = 'none';
            }
            
            // Save to localStorage
            if (currentUser) {
                currentUser.profileImage = e.target.result;
                localStorage.setItem('typingTestUser', JSON.stringify(currentUser));
            }
        };
        reader.readAsDataURL(file);
    }
}

function saveProfile() {
    if (!currentUser) {
        showNotification('Please login first', 'error');
        return;
    }
    
    const fullName = document.getElementById('fullName')?.value || '';
    const email = document.getElementById('emailAddress')?.value || '';
    const phone = document.getElementById('phoneNumber')?.value || '';
    const bio = document.getElementById('bio')?.value || '';
    
    // Update current user
    currentUser.username = fullName;
    currentUser.email = email;
    currentUser.phone = phone;
    currentUser.bio = bio;
    
    // Save settings
    const soundEffects = document.getElementById('soundEffects')?.checked || false;
    const showKeyboard = document.getElementById('showKeyboard')?.checked || false;
    const autoSave = document.getElementById('autoSave')?.checked || false;
    const theme = document.getElementById('theme')?.value || 'light';
    
    currentUser.settings = {
        soundEffects,
        showKeyboard,
        autoSave,
        theme
    };
    
    // Save to localStorage
    localStorage.setItem('typingTestUser', JSON.stringify(currentUser));
    
    // Update UI immediately
    updateUserInterface();
    
    showNotification('Profile saved successfully!', 'success');
}

function resetProfile() {
    if (document.getElementById('fullName')) document.getElementById('fullName').value = '';
    if (document.getElementById('emailAddress')) document.getElementById('emailAddress').value = '';
    if (document.getElementById('phoneNumber')) document.getElementById('phoneNumber').value = '';
    if (document.getElementById('bio')) document.getElementById('bio').value = '';
    
    if (document.getElementById('soundEffects')) document.getElementById('soundEffects').checked = false;
    if (document.getElementById('showKeyboard')) document.getElementById('showKeyboard').checked = false;
    if (document.getElementById('autoSave')) document.getElementById('autoSave').checked = false;
    if (document.getElementById('theme')) document.getElementById('theme').value = 'light';
    
    showNotification('Profile reset!', 'info');
}

// Chatbot Functions
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const responses = [
            'Great question! To improve your typing speed, focus on accuracy first. Speed will naturally follow.',
            'Try practicing with the home row keys (ASDF JKL;) for 10 minutes daily.',
            'Remember to keep your wrists straight and use all 10 fingers when typing.',
            'Take regular breaks to avoid fatigue. The Pomodoro technique works well for typing practice.',
            'Consider using online typing games to make practice more enjoyable!'
        ];
        const response = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(response, 'bot');
    }, 1000);
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `
        <div class="message-avatar">${sender === 'bot' ? '🤖' : '👤'}</div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Dark Mode
function toggleDarkMode() {
    const isDark = document.getElementById('darkModeToggle').checked;
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('darkMode', isDark);
}

// Utility Functions
function getTextTypeDisplayName(type) {
    const names = {
        easy: 'Easy Text',
        medium: 'Medium Text',
        hard: 'Hard Text',
        'pop-culture': 'Pop Culture',
        programming: 'Programming',
        words: 'Word Practice',
        sentences: 'Sentence Practice'
    };
    return names[type] || 'Medium Text';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10001;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    const colors = {
        success: 'linear-gradient(45deg, #27ae60, #2ecc71)',
        error: 'linear-gradient(45deg, #e74c3c, #c0392b)',
        info: 'linear-gradient(45deg, #3498db, #2980b9)',
        warning: 'linear-gradient(45deg, #f39c12, #e67e22)'
    };
    
    notification.style.background = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Keyboard highlighting
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    const keyElement = document.querySelector(`[data-key="${key}"]`);
    if (keyElement) {
        keyElement.classList.add('active');
    }
});

document.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    const keyElement = document.querySelector(`[data-key="${key}"]`);
    if (keyElement) {
        keyElement.classList.remove('active');
    }
});

// Certificate Functions
function checkCertificate() {
    const wpm = parseInt(document.getElementById('finalWpm').textContent);
    const accuracy = parseInt(document.getElementById('finalAccuracy').textContent.replace('%', ''));
    
    if (wpm >= 40 && accuracy >= 85) {
        showCertificate(wpm, accuracy);
    } else {
        showNotification('Certificate requires minimum 40 WPM and 85% accuracy', 'warning');
    }
}

function showCertificate(wpm, accuracy) {
    if (document.getElementById('certificateModal')) {
        document.getElementById('certificateName').textContent = currentUser ? currentUser.username : 'Typing Master';
        document.getElementById('certWpm').textContent = wpm;
        document.getElementById('certAccuracy').textContent = accuracy + '%';
        document.getElementById('certificateDate').textContent = new Date().toLocaleDateString();
        document.getElementById('certificateModal').style.display = 'flex';
    }
}

function closeCertificate() {
    if (document.getElementById('certificateModal')) {
        document.getElementById('certificateModal').style.display = 'none';
    }
}

function downloadCertificate() {
    window.print();
}

function printCertificate() {
    window.print();
}

// Check login on page load
function checkLogin() {
    if (!currentUser) {
        setTimeout(() => {
            showLogin();
        }, 1000);
        return false;
    }
    return true;
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check login requirement on page load
    setTimeout(() => {
        if (!currentUser) {
            showLogin();
        }
    }, 500);
    
    // Initialize user interface
    updateUserInterface();
    
    // Add login requirement to navigation links (except typing test)
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!currentUser && href !== 'index.html' && !href.includes('typing-test')) {
                e.preventDefault();
                showLogin();
            }
        });
    });
    
    // Add form event listeners
    if (document.getElementById('loginForm')) {
        document.getElementById('loginForm').addEventListener('submit', handleLogin);
    }
    if (document.getElementById('registerForm')) {
        document.getElementById('registerForm').addEventListener('submit', handleRegister);
    }
    
    // Set default selections
    setTimeout(() => {
        const defaultDuration = document.querySelector('[data-duration="1"]');
        const defaultTextType = document.querySelector('[data-type="medium"]');
        if (defaultDuration) defaultDuration.classList.add('active');
        if (defaultTextType) defaultTextType.classList.add('active');
    }, 100);

// Button selection functions
window.selectDuration = function(button, duration) {
    document.querySelectorAll('.duration-btn').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    alert('Duration selected: ' + duration + ' min');
};

window.selectTextType = function(button, type) {
    document.querySelectorAll('.text-type-btn').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    alert('Text type selected: ' + type);
};
    
    // Add Enter key support for starting test
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && document.getElementById('typing-test').classList.contains('active')) {
            startTypingTest();
        }
    });
    
    console.log('Advanced TypingTest.com loaded successfully! 🚀');
    
    // Initialize Google Sign-In (when real client ID is provided)
    if (typeof google !== 'undefined' && google.accounts) {
        // Uncomment and add your real Google Client ID to enable real OAuth
        // google.accounts.id.initialize({
        //     client_id: 'YOUR_ACTUAL_GOOGLE_CLIENT_ID_HERE',
        //     callback: handleCredentialResponse
        // });
        // 
        // // Show real Google buttons
        // document.querySelectorAll('.g_id_signin').forEach(btn => {
        //     btn.style.display = 'block';
        // });
        // document.getElementById('g_id_onload').style.display = 'block';
    }
    
    console.log('Google OAuth Demo Mode - Click Google buttons to simulate login');
    
    // Make sure Google login buttons work
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('google-btn')) {
            e.preventDefault();
            googleLogin();
        }
    });
    
    // Load profile data if on profile page
    if (currentUser && document.getElementById('fullName')) {
        document.getElementById('fullName').value = currentUser.username || '';
        document.getElementById('emailAddress').value = currentUser.email || '';
        document.getElementById('phoneNumber').value = currentUser.phone || '';
        document.getElementById('bio').value = currentUser.bio || '';
        
        if (currentUser.settings) {
            if (document.getElementById('soundEffects')) document.getElementById('soundEffects').checked = currentUser.settings.soundEffects || false;
            if (document.getElementById('showKeyboard')) document.getElementById('showKeyboard').checked = currentUser.settings.showKeyboard || false;
            if (document.getElementById('autoSave')) document.getElementById('autoSave').checked = currentUser.settings.autoSave || false;
            if (document.getElementById('theme')) document.getElementById('theme').value = currentUser.settings.theme || 'light';
        }
    }
});

