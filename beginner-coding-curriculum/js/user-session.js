// User Session Management System
class UserSession {
    constructor() {
        this.sessionKey = 'coding-curriculum-session';
        this.progressKey = 'coding-curriculum-progress';
        this.achievementsKey = 'coding-curriculum-achievements';
        this.startTime = Date.now();
        this.sessionData = this.loadSession();
        this.init();
    }

    init() {
        this.updateSessionDisplay();
        this.startSessionTimer();
        this.trackPageVisit();
        this.loadUserProgress();
        
        // Save session data every 30 seconds
        setInterval(() => {
            this.saveSession();
        }, 30000);

        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.saveSession();
        });
    }

    loadSession() {
        const saved = localStorage.getItem(this.sessionKey);
        const defaultSession = {
            totalStudyTime: 0,
            lastVisit: null,
            visitCount: 0,
            studyStreak: 0,
            lastStudyDate: null,
            currentSessionStart: Date.now(),
            episodesCompleted: 0,
            exercisesCompleted: 0,
            achievements: [],
            preferences: {
                language: 'javascript',
                theme: 'modern'
            }
        };

        if (saved) {
            const sessionData = { ...defaultSession, ...JSON.parse(saved) };
            sessionData.currentSessionStart = Date.now();
            return sessionData;
        }

        return defaultSession;
    }

    saveSession() {
        const currentTime = Date.now();
        const sessionDuration = currentTime - this.sessionData.currentSessionStart;
        
        this.sessionData.totalStudyTime += sessionDuration;
        this.sessionData.lastVisit = currentTime;
        this.sessionData.currentSessionStart = currentTime;
        
        localStorage.setItem(this.sessionKey, JSON.stringify(this.sessionData));
    }

    trackPageVisit() {
        this.sessionData.visitCount++;
        
        // Calculate study streak
        const today = new Date().toDateString();
        const lastStudyDate = this.sessionData.lastStudyDate;
        
        if (lastStudyDate) {
            const lastDate = new Date(lastStudyDate);
            const todayDate = new Date(today);
            const diffTime = todayDate - lastDate;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays === 1) {
                this.sessionData.studyStreak++;
            } else if (diffDays > 1) {
                this.sessionData.studyStreak = 1;
            }
        } else {
            this.sessionData.studyStreak = 1;
        }
        
        this.sessionData.lastStudyDate = today;
    }

    startSessionTimer() {
        setInterval(() => {
            this.updateSessionDisplay();
        }, 1000);
    }

    updateSessionDisplay() {
        const currentSessionTime = Date.now() - this.sessionData.currentSessionStart;
        const totalTime = this.sessionData.totalStudyTime + currentSessionTime;
        
        // Update session time display
        const sessionTimeElement = document.getElementById('sessionTime');
        if (sessionTimeElement) {
            sessionTimeElement.textContent = `เวลาเรียน: ${this.formatTime(currentSessionTime)}`;
        }

        // Update last visit display
        const lastVisitElement = document.getElementById('lastVisit');
        if (lastVisitElement && this.sessionData.lastVisit) {
            const lastVisit = new Date(this.sessionData.lastVisit);
            lastVisitElement.textContent = `เข้าชมล่าสุด: ${this.formatDate(lastVisit)}`;
        }

        // Update total study time
        const totalStudyTimeElement = document.getElementById('total-study-time');
        if (totalStudyTimeElement) {
            totalStudyTimeElement.textContent = `${Math.floor(totalTime / (1000 * 60))} นาที`;
        }

        // Update study streak
        const studyStreakElement = document.getElementById('study-streak');
        if (studyStreakElement) {
            studyStreakElement.textContent = `${this.sessionData.studyStreak} วัน`;
        }

        // Update exercises completed
        const exercisesCompletedElement = document.getElementById('exercises-completed');
        if (exercisesCompletedElement) {
            exercisesCompletedElement.textContent = `${this.sessionData.exercisesCompleted}/100+`;
        }
    }

    formatTime(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    formatDate(date) {
        const options = {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('th-TH', options);
    }

    loadUserProgress() {
        const progress = localStorage.getItem(this.progressKey);
        if (progress) {
            const progressData = JSON.parse(progress);
            this.updateProgressDisplay(progressData);
        }
    }

    updateProgressDisplay(progressData) {
        // Update overall progress
        const totalEpisodes = 12;
        const completedEpisodes = Object.keys(progressData.episodes || {}).filter(ep => 
            progressData.episodes[ep].completed
        ).length;
        
        const progressPercentage = Math.round((completedEpisodes / totalEpisodes) * 100);
        
        // Update progress circle
        const progressRing = document.querySelector('.progress-ring-fill');
        if (progressRing) {
            const circumference = 2 * Math.PI * 54; // radius = 54
            const offset = circumference - (progressPercentage / 100) * circumference;
            progressRing.style.strokeDashoffset = offset;
        }

        // Update progress text
        const progressPercentageElement = document.getElementById('progress-percentage');
        if (progressPercentageElement) {
            progressPercentageElement.textContent = `${progressPercentage}%`;
        }

        const episodesCompletedElement = document.getElementById('episodes-completed');
        if (episodesCompletedElement) {
            episodesCompletedElement.textContent = `${completedEpisodes}/${totalEpisodes} Episodes`;
        }

        // Update session data
        this.sessionData.episodesCompleted = completedEpisodes;
        
        // Calculate total exercises completed
        let totalExercises = 0;
        Object.values(progressData.episodes || {}).forEach(episode => {
            if (episode.exercises) {
                totalExercises += Object.keys(episode.exercises).filter(ex => 
                    episode.exercises[ex].completed
                ).length;
            }
        });
        
        this.sessionData.exercisesCompleted = totalExercises;
    }

    updateEpisodeProgress(episodeId, exerciseId, completed = true) {
        let progress = JSON.parse(localStorage.getItem(this.progressKey) || '{"episodes": {}}');
        
        if (!progress.episodes[episodeId]) {
            progress.episodes[episodeId] = {
                completed: false,
                exercises: {},
                startTime: Date.now(),
                completedTime: null
            };
        }

        if (exerciseId) {
            progress.episodes[episodeId].exercises[exerciseId] = {
                completed: completed,
                completedTime: completed ? Date.now() : null
            };
        }

        // Check if episode is completed
        const episode = progress.episodes[episodeId];
        const totalExercises = this.getEpisodeExerciseCount(episodeId);
        const completedExercises = Object.keys(episode.exercises).filter(ex => 
            episode.exercises[ex].completed
        ).length;

        if (completedExercises >= totalExercises && !episode.completed) {
            episode.completed = true;
            episode.completedTime = Date.now();
            this.unlockAchievement(`episode_${episodeId}_completed`);
        }

        localStorage.setItem(this.progressKey, JSON.stringify(progress));
        this.updateProgressDisplay(progress);
        
        // Check for achievements
        this.checkAchievements(progress);
    }

    getEpisodeExerciseCount(episodeId) {
        const exerciseCounts = {
            '1': 5, '2': 3, '3': 7, '4': 10,
            '5': 8, '6': 12, '7': 10, '8': 15,
            '9': 6, '10': 8, '11': 5, '12': 12
        };
        return exerciseCounts[episodeId] || 5;
    }

    unlockAchievement(achievementId) {
        if (!this.sessionData.achievements.includes(achievementId)) {
            this.sessionData.achievements.push(achievementId);
            this.showAchievementNotification(achievementId);
        }
    }

    showAchievementNotification(achievementId) {
        const achievements = {
            'first_episode': { icon: '🎯', title: 'First Steps', description: 'เริ่มต้น Episode แรก!' },
            'episode_1_completed': { icon: '🏆', title: 'Beginner', description: 'จบ Episode 1 แล้ว!' },
            'episode_4_completed': { icon: '💪', title: 'Getting Strong', description: 'จบ Phase 1 แล้ว!' },
            'episode_8_completed': { icon: '🚀', title: 'Core Master', description: 'จบ Phase 2 แล้ว!' },
            'episode_12_completed': { icon: '👑', title: 'Graduate', description: 'จบหลักสูตรแล้ว!' },
            'streak_7': { icon: '🔥', title: 'Week Warrior', description: 'เรียนต่อเนื่อง 7 วัน!' },
            'exercises_50': { icon: '💯', title: 'Half Century', description: 'ทำแบบฝึกหัด 50 ข้อแล้ว!' }
        };

        const achievement = achievements[achievementId];
        if (achievement) {
            this.createNotification(achievement);
        }
    }

    createNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-text">
                    <div class="achievement-title">${achievement.title}</div>
                    <div class="achievement-description">${achievement.description}</div>
                </div>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #4CAF50, #45a049);
            color: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 8px 30px rgba(76, 175, 80, 0.3);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.5s ease;
            max-width: 300px;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 4000);
    }

    checkAchievements(progress) {
        // Check streak achievements
        if (this.sessionData.studyStreak >= 7) {
            this.unlockAchievement('streak_7');
        }

        // Check exercise achievements
        if (this.sessionData.exercisesCompleted >= 50) {
            this.unlockAchievement('exercises_50');
        }

        // Check episode completion achievements
        const completedEpisodes = Object.keys(progress.episodes).filter(ep => 
            progress.episodes[ep].completed
        ).length;

        if (completedEpisodes >= 4) {
            this.unlockAchievement('phase_1_completed');
        }
        if (completedEpisodes >= 8) {
            this.unlockAchievement('phase_2_completed');
        }
        if (completedEpisodes >= 12) {
            this.unlockAchievement('graduate');
        }
    }

    exportProgress() {
        const data = {
            session: this.sessionData,
            progress: JSON.parse(localStorage.getItem(this.progressKey) || '{}'),
            achievements: JSON.parse(localStorage.getItem(this.achievementsKey) || '[]'),
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `coding-progress-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showMessage('ส่งออกข้อมูลสำเร็จ!', 'success');
    }

    importProgress() {
        document.getElementById('importFile').click();
    }

    handleImportFile(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.session) {
                    this.sessionData = { ...this.sessionData, ...data.session };
                    localStorage.setItem(this.sessionKey, JSON.stringify(this.sessionData));
                }
                
                if (data.progress) {
                    localStorage.setItem(this.progressKey, JSON.stringify(data.progress));
                }
                
                if (data.achievements) {
                    localStorage.setItem(this.achievementsKey, JSON.stringify(data.achievements));
                }

                this.loadUserProgress();
                this.updateSessionDisplay();
                this.showMessage('นำเข้าข้อมูลสำเร็จ!', 'success');
                
                // Reload page to reflect changes
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
                
            } catch (error) {
                this.showMessage('ไฟล์ไม่ถูกต้อง กรุณาลองใหม่', 'error');
            }
        };
        reader.readAsText(file);
    }

    resetAllProgress() {
        if (confirm('คุณแน่ใจหรือไม่ที่จะรีเซ็ตความคืบหน้าทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้')) {
            localStorage.removeItem(this.sessionKey);
            localStorage.removeItem(this.progressKey);
            localStorage.removeItem(this.achievementsKey);
            
            this.showMessage('รีเซ็ตข้อมูลสำเร็จ!', 'info');
            
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }
    }

    showMessage(text, type = 'info') {
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(message);
            }, 300);
        }, 3000);
    }

    // Public methods for external use
    markExerciseCompleted(episodeId, exerciseId) {
        this.updateEpisodeProgress(episodeId, exerciseId, true);
    }

    getSessionData() {
        return this.sessionData;
    }

    getProgressData() {
        return JSON.parse(localStorage.getItem(this.progressKey) || '{"episodes": {}}');
    }
}

// Global functions
function exportProgress() {
    if (window.userSession) {
        window.userSession.exportProgress();
    }
}

function importProgress() {
    if (window.userSession) {
        window.userSession.importProgress();
    }
}

function handleImportFile(event) {
    if (window.userSession) {
        window.userSession.handleImportFile(event);
    }
}

function resetAllProgress() {
    if (window.userSession) {
        window.userSession.resetAllProgress();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.userSession = new UserSession();
});