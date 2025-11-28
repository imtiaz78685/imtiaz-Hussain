class ProfileManager {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('typingMasterUser')) || null;
        
        this.achievements = [
            {id: 'first_test', title: 'First Steps', desc: 'Complete your first test', icon: '🎯'},
            {id: 'speed_demon', title: 'Speed Demon', desc: 'Reach 50 WPM', icon: '⚡'},
            {id: 'accuracy_master', title: 'Accuracy Master', desc: 'Get 95% accuracy', icon: '🎯'},
            {id: 'persistent', title: 'Persistent', desc: 'Complete 10 tests', icon: '🔥'},
            {id: 'lightning_fast', title: 'Lightning Fast', desc: 'Reach 80 WPM', icon: '⚡'},
            {id: 'expert', title: 'Typing Expert', desc: 'Reach Level 10', icon: '👑'}
        ];
        
        this.initializeElements();
        this.bindEvents();
        this.loadProfile();
    }

    initializeElements() {
        // Profile elements
        this.profilePhoto = document.getElementById('profilePhoto');
        this.changePhoto = document.getElementById('changePhoto');
        this.photoInput = document.getElementById('photoInput');
        this.profileName = document.getElementById('profileName');
        this.profileEmail = document.getElementById('profileEmail');
        this.profilePhone = document.getElementById('profilePhone');
        this.profileBioText = document.getElementById('profileBioText');
        this.profileLevel = document.getElementById('profileLevel');
        this.profileLevelBar = document.getElementById('profileLevelBar');
        this.editProfile = document.getElementById('editProfile');
        
        // Edit modal elements
        this.editModal = document.getElementById('editModal');
        this.closeEdit = document.getElementById('closeEdit');
        this.editEmail = document.getElementById('editEmail');
        this.editPhone = document.getElementById('editPhone');
        this.editBio = document.getElementById('editBio');
        this.saveProfile = document.getElementById('saveProfile');
        this.cancelEdit = document.getElementById('cancelEdit');
        
        // Stats elements
        this.testsCompleted = document.getElementById('testsCompleted');
        this.profileBestWpm = document.getElementById('profileBestWpm');
        this.avgAccuracy = document.getElementById('avgAccuracy');
        this.totalTime = document.getElementById('totalTime');
        this.achievementsGrid = document.getElementById('achievementsGrid');
        
        // Other elements
        this.userWelcome = document.getElementById('userWelcome');
        this.logoutBtn = document.getElementById('logoutBtn');
    }

    bindEvents() {
        // Profile photo change
        if (this.changePhoto) {
            this.changePhoto.addEventListener('click', () => this.photoInput.click());
        }
        if (this.photoInput) {
            this.photoInput.addEventListener('change', (e) => this.handlePhotoChange(e));
        }
        
        // Edit profile
        if (this.editProfile) {
            this.editProfile.addEventListener('click', () => this.showEditModal());
        }
        
        // Edit modal events
        if (this.closeEdit) {
            this.closeEdit.addEventListener('click', () => this.hideEditModal());
        }
        if (this.cancelEdit) {
            this.cancelEdit.addEventListener('click', () => this.hideEditModal());
        }
        if (this.saveProfile) {
            this.saveProfile.addEventListener('click', () => this.saveProfileChanges());
        }
        
        // Logout
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    loadProfile() {
        if (!this.currentUser) {
            window.location.href = 'index.html';
            return;
        }
        
        this.updateUserInfo();
        this.updateStats();
        this.renderAchievements();
    }

    updateUserInfo() {
        if (this.profileName) {
            this.profileName.textContent = this.currentUser.username;
        }
        
        if (this.profileEmail) {
            this.profileEmail.textContent = this.currentUser.email || 'No email provided';
        }
        
        if (this.profilePhone) {
            this.profilePhone.textContent = this.currentUser.phone || 'No phone provided';
        }
        
        if (this.profileBioText) {
            this.profileBioText.textContent = this.currentUser.bio || 'No bio provided';
        }
        
        if (this.profileLevel) {
            this.profileLevel.textContent = this.currentUser.level || 1;
        }
        
        if (this.profileLevelBar) {
            const experience = this.currentUser.experience || 0;
            const currentLevelXp = ((this.currentUser.level || 1) - 1) * 100;
            const nextLevelXp = (this.currentUser.level || 1) * 100;
            const progress = ((experience - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;
            this.profileLevelBar.style.width = Math.max(0, Math.min(100, progress)) + '%';
        }
        
        if (this.profilePhoto && this.currentUser.profilePhoto) {
            this.profilePhoto.src = this.currentUser.profilePhoto;
        }
        
        if (this.userWelcome) {
            this.userWelcome.textContent = `Welcome, ${this.currentUser.username}!`;
        }
    }

    updateStats() {
        const stats = this.currentUser.stats || {};
        
        if (this.testsCompleted) {
            this.testsCompleted.textContent = stats.testsCompleted || 0;
        }
        
        if (this.profileBestWpm) {
            this.profileBestWpm.textContent = stats.bestWpm || 0;
        }
        
        if (this.avgAccuracy) {
            this.avgAccuracy.textContent = (stats.avgAccuracy || 0) + '%';
        }
        
        if (this.totalTime) {
            this.totalTime.textContent = (stats.totalTime || 0) + ' min';
        }
    }

    renderAchievements() {
        if (!this.achievementsGrid) return;
        
        this.achievementsGrid.innerHTML = '';
        const stats = this.currentUser.stats || {};
        
        this.achievements.forEach(achievement => {
            const isUnlocked = this.checkAchievement(achievement, stats);
            
            const achievementEl = document.createElement('div');
            achievementEl.className = `achievement ${isUnlocked ? 'unlocked' : 'locked'}`;
            achievementEl.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-desc">${achievement.desc}</div>
            `;
            
            this.achievementsGrid.appendChild(achievementEl);
        });
    }

    checkAchievement(achievement, stats) {
        const level = this.currentUser.level || 1;
        const testsCompleted = stats.testsCompleted || 0;
        const bestWpm = stats.bestWpm || 0;
        const avgAccuracy = stats.avgAccuracy || 0;
        
        switch (achievement.id) {
            case 'first_test':
                return testsCompleted >= 1;
            case 'speed_demon':
                return bestWpm >= 50;
            case 'accuracy_master':
                return avgAccuracy >= 95;
            case 'persistent':
                return testsCompleted >= 10;
            case 'lightning_fast':
                return bestWpm >= 80;
            case 'expert':
                return level >= 10;
            default:
                return false;
        }
    }

    handlePhotoChange(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const photoData = e.target.result;
                this.profilePhoto.src = photoData;
                this.currentUser.profilePhoto = photoData;
                this.saveUserData();
            };
            reader.readAsDataURL(file);
        }
    }

    showEditModal() {
        if (this.editEmail) this.editEmail.value = this.currentUser.email || '';
        if (this.editPhone) this.editPhone.value = this.currentUser.phone || '';
        if (this.editBio) this.editBio.value = this.currentUser.bio || '';
        
        if (this.editModal) {
            this.editModal.style.display = 'flex';
        }
    }

    hideEditModal() {
        if (this.editModal) {
            this.editModal.style.display = 'none';
        }
    }

    saveProfileChanges() {
        this.currentUser.email = this.editEmail.value.trim();
        this.currentUser.phone = this.editPhone.value.trim();
        this.currentUser.bio = this.editBio.value.trim();
        
        this.saveUserData();
        this.updateUserInfo();
        this.hideEditModal();
        
        this.showNotification('Profile updated successfully!', 'success');
    }

    saveUserData() {
        localStorage.setItem('typingMasterUser', JSON.stringify(this.currentUser));
        
        const users = JSON.parse(localStorage.getItem('typingMasterUsers') || '{}');
        users[this.currentUser.username.toLowerCase()] = this.currentUser;
        localStorage.setItem('typingMasterUsers', JSON.stringify(users));
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 10px;
            color: white;
            font-weight: bold;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;
        
        const colors = {
            success: 'linear-gradient(45deg, #28a745, #20c997)',
            error: 'linear-gradient(45deg, #dc3545, #fd7e14)',
            info: 'linear-gradient(45deg, #17a2b8, #6f42c1)'
        };
        
        notification.style.background = colors[type] || colors.info;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    logout() {
        localStorage.removeItem('typingMasterUser');
        window.location.href = 'index.html';
    }
}

// Add CSS for profile features
const style = document.createElement('style');
style.textContent = `
    .avatar-image {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        object-fit: cover;
        border: 4px solid #667eea;
    }
    
    .change-photo-btn {
        position: absolute;
        bottom: 0;
        right: 0;
        background: #667eea;
        color: white;
        border: none;
        border-radius: 50%;
        width: 35px;
        height: 35px;
        cursor: pointer;
        font-size: 1rem;
    }
    
    .profile-avatar {
        position: relative;
        display: inline-block;
    }
    
    .edit-btn {
        background: linear-gradient(45deg, #4facfe, #00f2fe);
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.9rem;
        margin-top: 10px;
    }
    
    .edit-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    }
    
    .edit-container {
        background: white;
        border-radius: 20px;
        width: 90%;
        max-width: 500px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }
    
    .edit-header {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 20px;
        border-radius: 20px 20px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .edit-header h2 {
        margin: 0;
        font-size: 1.5rem;
    }
    
    #closeEdit {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .edit-content {
        padding: 30px;
    }
    
    .form-group {
        margin-bottom: 20px;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 5px;
        font-weight: bold;
        color: #333;
    }
    
    .form-group input,
    .form-group textarea {
        width: 100%;
        padding: 12px;
        border: 2px solid #e9ecef;
        border-radius: 10px;
        font-size: 1rem;
        box-sizing: border-box;
    }
    
    .form-group input:focus,
    .form-group textarea:focus {
        outline: none;
        border-color: #667eea;
    }
    
    .edit-actions {
        display: flex;
        gap: 15px;
        justify-content: center;
    }
    
    .save-btn {
        background: linear-gradient(45deg, #28a745, #20c997);
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
    }
    
    .cancel-btn {
        background: linear-gradient(45deg, #dc3545, #fd7e14);
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
    }
    
    .achievements-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 15px;
    }
    
    .achievement {
        background: white;
        border-radius: 10px;
        padding: 15px;
        text-align: center;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s ease;
    }
    
    .achievement:hover {
        transform: translateY(-2px);
    }
    
    .achievement.unlocked {
        background: linear-gradient(45deg, #ffd700, #ffed4e);
        color: #333;
    }
    
    .achievement.locked {
        background: #f8f9fa;
        color: #999;
        opacity: 0.7;
    }
    
    .achievement-icon {
        font-size: 2rem;
        margin-bottom: 8px;
    }
    
    .achievement-title {
        font-size: 0.9rem;
        font-weight: bold;
        margin-bottom: 5px;
    }
    
    .achievement-desc {
        font-size: 0.8rem;
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    new ProfileManager();
});