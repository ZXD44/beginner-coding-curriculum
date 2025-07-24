// Achievements System
class AchievementSystem {
    constructor() {
        this.achievements = {
            // Episode Completion Achievements
            'first_episode': {
                id: 'first_episode',
                icon: '🎯',
                title: 'First Steps',
                description: 'เริ่มต้น Episode แรก',
                category: 'progress',
                unlocked: false
            },
            'episode_1_completed': {
                id: 'episode_1_completed',
                icon: '🏆',
                title: 'Beginner',
                description: 'จบ Episode 1',
                category: 'episodes',
                unlocked: false
            },
            'episode_4_completed': {
                id: 'episode_4_completed',
                icon: '💪',
                title: 'Foundation Master',
                description: 'จบ Phase 1 (Episodes 1-4)',
                category: 'phases',
                unlocked: false
            },
            'episode_8_completed': {
                id: 'episode_8_completed',
                icon: '🚀',
                title: 'Core Master',
                description: 'จบ Phase 2 (Episodes 5-8)',
                category: 'phases',
                unlocked: false
            },
            'episode_12_completed': {
                id: 'episode_12_completed',
                icon: '👑',
                title: 'Graduate',
                description: 'จบหลักสูตรทั้งหมด',
                category: 'completion',
                unlocked: false
            },

            // Study Streak Achievements
            'streak_3': {
                id: 'streak_3',
                icon: '🔥',
                title: 'Getting Hot',
                description: 'เรียนต่อเนื่อง 3 วัน',
                category: 'streak',
                unlocked: false
            },
            'streak_7': {
                id: 'streak_7',
                icon: '🔥',
                title: 'Week Warrior',
                description: 'เรียนต่อเนื่อง 7 วัน',
                category: 'streak',
                unlocked: false
            },
            'streak_30': {
                id: 'streak_30',
                icon: '🔥',
                title: 'Month Master',
                description: 'เรียนต่อเนื่อง 30 วัน',
                category: 'streak',
                unlocked: false
            },

            // Exercise Achievements
            'exercises_10': {
                id: 'exercises_10',
                icon: '💯',
                title: 'Getting Started',
                description: 'ทำแบบฝึกหัด 10 ข้อ',
                category: 'exercises',
                unlocked: false
            },
            'exercises_25': {
                id: 'exercises_25',
                icon: '💯',
                title: 'Quarter Century',
                description: 'ทำแบบฝึกหัด 25 ข้อ',
                category: 'exercises',
                unlocked: false
            },
            'exercises_50': {
                id: 'exercises_50',
                icon: '💯',
                title: 'Half Century',
                description: 'ทำแบบฝึกหัด 50 ข้อ',
                category: 'exercises',
                unlocked: false
            },
            'exercises_100': {
                id: 'exercises_100',
                icon: '💯',
                title: 'Centurion',
                description: 'ทำแบบฝึกหัด 100 ข้อ',
                category: 'exercises',
                unlocked: false
            },

            // Time-based Achievements
            'study_1hour': {
                id: 'study_1hour',
                icon: '⏰',
                title: 'Dedicated Learner',
                description: 'เรียนรวม 1 ชั่วโมง',
                category: 'time',
                unlocked: false
            },
            'study_10hours': {
                id: 'study_10hours',
                icon: '⏰',
                title: 'Committed Student',
                description: 'เรียนรวม 10 ชั่วโมง',
                category: 'time',
                unlocked: false
            },
            'study_50hours': {
                id: 'study_50hours',
                icon: '⏰',
                title: 'Time Master',
                description: 'เรียนรวม 50 ชั่วโมง',
                category: 'time',
                unlocked: false
            },

            // Language Achievements
            'js_master': {
                id: 'js_master',
                icon: '🟨',
                title: 'JavaScript Master',
                description: 'จบ JavaScript exercises ทั้งหมด',
                category: 'language',
                unlocked: false
            },
            'python_master': {
                id: 'python_master',
                icon: '🐍',
                title: 'Python Master',
                description: 'จบ Python exercises ทั้งหมด',
                category: 'language',
                unlocked: false
            },
            'go_master': {
                id: 'go_master',
                icon: '🐹',
                title: 'Golang Master',
                description: 'จบ Golang exercises ทั้งหมด',
                category: 'language',
                unlocked: false
            },
            'polyglot': {
                id: 'polyglot',
                icon: '🌟',
                title: 'Polyglot Programmer',
                description: 'จบทั้ง 3 ภาษา',
                category: 'language',
                unlocked: false
            },

            // Special Achievements
            'night_owl': {
                id: 'night_owl',
                icon: '🦉',
                title: 'Night Owl',
                description: 'เรียนหลัง 22:00 น.',
                category: 'special',
                unlocked: false
            },
            'early_bird': {
                id: 'early_bird',
                icon: '🐦',
                title: 'Early Bird',
                description: 'เรียนก่อน 06:00 น.',
                category: 'special',
                unlocked: false
            },
            'speed_runner': {
                id: 'speed_runner',
                icon: '⚡',
                title: 'Speed Runner',
                description: 'จบ Episode ใน 1 วัน',
                category: 'special',
                unlocked: false
            },
            'perfectionist': {
                id: 'perfectionist',
                icon: '✨',
                title: 'Perfectionist',
                description: 'ทำแบบฝึกหัดถูกทุกข้อใน Episode',
                category: 'special',
                unlocked: false
            }
        };

        this.loadAchievements();
        this.renderAchievements();
    }

    loadAchievements() {
        const saved = localStorage.getItem('coding-curriculum-achievements');
        if (saved) {
            const unlockedIds = JSON.parse(saved);
            unlockedIds.forEach(id => {
                if (this.achievements[id]) {
                    this.achievements[id].unlocked = true;
                }
            });
        }
    }

    saveAchievements() {
        const unlockedIds = Object.keys(this.achievements).filter(id => 
            this.achievements[id].unlocked
        );
        localStorage.setItem('coding-curriculum-achievements', JSON.stringify(unlockedIds));
    }

    unlockAchievement(achievementId) {
        if (this.achievements[achievementId] && !this.achievements[achievementId].unlocked) {
            this.achievements[achievementId].unlocked = true;
            this.saveAchievements();
            this.renderAchievements();
            this.showAchievementNotification(this.achievements[achievementId]);
            return true;
        }
        return false;
    }

    checkAchievements(sessionData, progressData) {
        // Episode completion achievements
        const completedEpisodes = Object.keys(progressData.episodes || {}).filter(ep => 
            progressData.episodes[ep].completed
        ).length;

        if (completedEpisodes >= 1) this.unlockAchievement('episode_1_completed');
        if (completedEpisodes >= 4) this.unlockAchievement('episode_4_completed');
        if (completedEpisodes >= 8) this.unlockAchievement('episode_8_completed');
        if (completedEpisodes >= 12) this.unlockAchievement('episode_12_completed');

        // Exercise achievements
        const exercisesCompleted = sessionData.exercisesCompleted || 0;
        if (exercisesCompleted >= 10) this.unlockAchievement('exercises_10');
        if (exercisesCompleted >= 25) this.unlockAchievement('exercises_25');
        if (exercisesCompleted >= 50) this.unlockAchievement('exercises_50');
        if (exercisesCompleted >= 100) this.unlockAchievement('exercises_100');

        // Streak achievements
        const streak = sessionData.studyStreak || 0;
        if (streak >= 3) this.unlockAchievement('streak_3');
        if (streak >= 7) this.unlockAchievement('streak_7');
        if (streak >= 30) this.unlockAchievement('streak_30');

        // Time-based achievements
        const totalHours = (sessionData.totalStudyTime || 0) / (1000 * 60 * 60);
        if (totalHours >= 1) this.unlockAchievement('study_1hour');
        if (totalHours >= 10) this.unlockAchievement('study_10hours');
        if (totalHours >= 50) this.unlockAchievement('study_50hours');

        // Time-specific achievements
        const currentHour = new Date().getHours();
        if (currentHour >= 22 || currentHour <= 2) {
            this.unlockAchievement('night_owl');
        }
        if (currentHour >= 5 && currentHour <= 6) {
            this.unlockAchievement('early_bird');
        }

        // Language mastery achievements
        this.checkLanguageMastery(progressData);
    }

    checkLanguageMastery(progressData) {
        const languages = ['javascript', 'python', 'golang'];
        const masteredLanguages = [];

        languages.forEach(lang => {
            let langExercises = 0;
            let langCompleted = 0;

            Object.values(progressData.episodes || {}).forEach(episode => {
                if (episode.exercises) {
                    Object.entries(episode.exercises).forEach(([exerciseId, exercise]) => {
                        if (exerciseId.includes(lang)) {
                            langExercises++;
                            if (exercise.completed) langCompleted++;
                        }
                    });
                }
            });

            // If completed 80% or more of language exercises
            if (langExercises > 0 && (langCompleted / langExercises) >= 0.8) {
                masteredLanguages.push(lang);
                if (lang === 'javascript') this.unlockAchievement('js_master');
                if (lang === 'python') this.unlockAchievement('python_master');
                if (lang === 'golang') this.unlockAchievement('go_master');
            }
        });

        if (masteredLanguages.length >= 3) {
            this.unlockAchievement('polyglot');
        }
    }

    renderAchievements() {
        const container = document.getElementById('achievementsGrid');
        if (!container) return;

        container.innerHTML = '';

        // Group achievements by category
        const categories = {
            'progress': [],
            'episodes': [],
            'phases': [],
            'completion': [],
            'streak': [],
            'exercises': [],
            'time': [],
            'language': [],
            'special': []
        };

        Object.values(this.achievements).forEach(achievement => {
            categories[achievement.category].push(achievement);
        });

        // Render achievements in order of importance
        const renderOrder = ['completion', 'phases', 'episodes', 'language', 'exercises', 'streak', 'time', 'special', 'progress'];
        
        renderOrder.forEach(category => {
            categories[category].forEach(achievement => {
                const achievementElement = this.createAchievementElement(achievement);
                container.appendChild(achievementElement);
            });
        });
    }

    createAchievementElement(achievement) {
        const element = document.createElement('div');
        element.className = `achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`;
        element.title = achievement.description;
        
        element.innerHTML = `
            <div class="achievement-icon">${achievement.unlocked ? achievement.icon : '🔒'}</div>
            <div class="achievement-title">${achievement.unlocked ? achievement.title : '???'}</div>
        `;

        // Add click handler for unlocked achievements
        if (achievement.unlocked) {
            element.addEventListener('click', () => {
                this.showAchievementDetails(achievement);
            });
        }

        return element;
    }

    showAchievementDetails(achievement) {
        const modal = document.createElement('div');
        modal.className = 'achievement-modal';
        modal.innerHTML = `
            <div class="achievement-modal-content">
                <div class="achievement-modal-header">
                    <div class="achievement-modal-icon">${achievement.icon}</div>
                    <h3>${achievement.title}</h3>
                    <button class="achievement-modal-close">&times;</button>
                </div>
                <div class="achievement-modal-body">
                    <p>${achievement.description}</p>
                    <div class="achievement-category">หมวดหมู่: ${this.getCategoryName(achievement.category)}</div>
                </div>
            </div>
        `;

        // Add styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;

        document.body.appendChild(modal);

        // Close modal handlers
        const closeBtn = modal.querySelector('.achievement-modal-close');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }

    getCategoryName(category) {
        const names = {
            'progress': 'ความคืบหน้า',
            'episodes': 'Episodes',
            'phases': 'Phases',
            'completion': 'การจบหลักสูตร',
            'streak': 'การเรียนต่อเนื่อง',
            'exercises': 'แบบฝึกหัด',
            'time': 'เวลาเรียน',
            'language': 'ภาษาโปรแกรม',
            'special': 'พิเศษ'
        };
        return names[category] || category;
    }

    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-notification-content">
                <div class="achievement-notification-icon">${achievement.icon}</div>
                <div class="achievement-notification-text">
                    <div class="achievement-notification-title">Achievement Unlocked!</div>
                    <div class="achievement-notification-name">${achievement.title}</div>
                    <div class="achievement-notification-description">${achievement.description}</div>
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
            max-width: 320px;
            border: 2px solid rgba(255, 255, 255, 0.2);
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
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }, 5000);

        // Add click to dismiss
        notification.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 500);
        });
    }

    getUnlockedCount() {
        return Object.values(this.achievements).filter(a => a.unlocked).length;
    }

    getTotalCount() {
        return Object.keys(this.achievements).length;
    }

    getProgress() {
        const unlocked = this.getUnlockedCount();
        const total = this.getTotalCount();
        return Math.round((unlocked / total) * 100);
    }
}

// Initialize achievements system
document.addEventListener('DOMContentLoaded', () => {
    window.achievementSystem = new AchievementSystem();
    
    // Update achievements when session data changes
    if (window.userSession) {
        setInterval(() => {
            const sessionData = window.userSession.getSessionData();
            const progressData = window.userSession.getProgressData();
            window.achievementSystem.checkAchievements(sessionData, progressData);
        }, 5000);
    }
});

// Add CSS for achievement modal
const achievementStyles = document.createElement('style');
achievementStyles.textContent = `
.achievement-modal-content {
    background: white;
    border-radius: 20px;
    padding: 0;
    max-width: 500px;
    width: 90%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    overflow: hidden;
}

.achievement-modal-header {
    background: linear-gradient(135deg, #4CAF50, #45a049);
    color: white;
    padding: 30px;
    text-align: center;
    position: relative;
}

.achievement-modal-icon {
    font-size: 4em;
    margin-bottom: 15px;
}

.achievement-modal-header h3 {
    margin: 0;
    font-size: 1.5em;
    font-weight: 600;
}

.achievement-modal-close {
    position: absolute;
    top: 15px;
    right: 20px;
    background: none;
    border: none;
    color: white;
    font-size: 2em;
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.3s ease;
}

.achievement-modal-close:hover {
    opacity: 1;
}

.achievement-modal-body {
    padding: 30px;
    text-align: center;
}

.achievement-modal-body p {
    font-size: 1.1em;
    color: #666;
    margin-bottom: 20px;
}

.achievement-category {
    background: rgba(102, 126, 234, 0.1);
    color: #667eea;
    padding: 10px 20px;
    border-radius: 20px;
    display: inline-block;
    font-weight: 500;
}

.achievement-notification-content {
    display: flex;
    align-items: center;
    gap: 15px;
}

.achievement-notification-icon {
    font-size: 2.5em;
    flex-shrink: 0;
}

.achievement-notification-title {
    font-weight: 700;
    font-size: 1.1em;
    margin-bottom: 5px;
}

.achievement-notification-name {
    font-weight: 600;
    font-size: 1em;
    margin-bottom: 3px;
}

.achievement-notification-description {
    font-size: 0.9em;
    opacity: 0.9;
}
`;

document.head.appendChild(achievementStyles);