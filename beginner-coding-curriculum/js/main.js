// Main JavaScript for Beginner Coding Curriculum - Enhanced Version

// Global variables
let currentLanguage = 'javascript';
let progressData = {};
let isInitialized = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    if (!isInitialized) {
        initializeApp();
        isInitialized = true;
    }
});

function initializeApp() {
    loadProgress();
    updateProgressDisplay();
    setupEventListeners();
    loadLanguagePreference();
    updateLanguageProgress();
    initializeAnimations();

    // Wait for user session to be ready
    setTimeout(() => {
        syncWithUserSession();
    }, 1000);
}

function setupEventListeners() {
    // Language selection
    const languageCards = document.querySelectorAll('.language-card');
    languageCards.forEach(card => {
        card.addEventListener('click', function () {
            const language = this.dataset.language;
            selectLanguage(language);

            // Track language selection
            if (window.userSession) {
                window.userSession.sessionData.preferences.language = language;
            }
        });
    });

    // Episode cards with enhanced interaction
    const episodeCards = document.querySelectorAll('.episode-card');
    episodeCards.forEach(card => {
        card.addEventListener('click', function (e) {
            if (!this.classList.contains('locked') && !e.target.closest('a, button')) {
                const episode = this.dataset.episode;
                const link = this.querySelector('a.btn-start');
                if (link) {
                    // Track episode start
                    if (window.userSession && window.achievementSystem) {
                        window.userSession.updateEpisodeProgress(episode, 'started', false);
                        window.achievementSystem.unlockAchievement('first_episode');
                    }
                    window.location.href = link.href;
                }
            }
        });

        // No hover effects
    });

    // Add smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function selectLanguage(language) {
    currentLanguage = language;

    // Update UI with animation
    const languageCards = document.querySelectorAll('.language-card');
    languageCards.forEach(card => {
        card.classList.remove('selected');
        if (card.dataset.language === language) {
            card.classList.add('selected');
            // No animation for hover effect
        }
    });

    // Save preference
    localStorage.setItem('preferred-language', language);

    // Update progress display for selected language
    updateLanguageProgress();

    // Don't show language-specific tips
}

function showLanguageTips(language) {
    const tips = {
        javascript: 'JavaScript เหมาะสำหรับการพัฒนาเว็บไซต์และแอปพลิเคชัน',
        python: 'Python เหมาะสำหรับ Data Science, AI และการเรียนรู้เบื้องต้น',
        golang: 'Golang เหมาะสำหรับระบบ Backend และ Microservices'
    };

    // Create temporary tip notification
    const tip = document.createElement('div');
    tip.className = 'language-tip';
    tip.textContent = tips[language];
    tip.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(102, 126, 234, 0.9);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        z-index: 1000;
        font-weight: 500;
        backdrop-filter: blur(10px);
        animation: slideUp 0.5s ease-out;
    `;

    document.body.appendChild(tip);

    setTimeout(() => {
        tip.style.animation = 'slideDown 0.5s ease-out';
        setTimeout(() => {
            if (document.body.contains(tip)) {
                document.body.removeChild(tip);
            }
        }, 500);
    }, 3000);
}

function loadLanguagePreference() {
    const saved = localStorage.getItem('preferred-language');
    if (saved) {
        selectLanguage(saved);
    }
}

function loadProgress() {
    const saved = localStorage.getItem('coding-curriculum-progress');
    if (saved) {
        progressData = JSON.parse(saved);
    } else {
        progressData = {
            episodes: {},
            languages: {
                javascript: { completed: 0, total: 0 },
                python: { completed: 0, total: 0 },
                golang: { completed: 0, total: 0 }
            },
            overall: { completed: 0, total: 12 }
        };
    }
}

function saveProgress() {
    localStorage.setItem('coding-curriculum-progress', JSON.stringify(progressData));
}

function syncWithUserSession() {
    if (window.userSession) {
        const sessionProgress = window.userSession.getProgressData();
        if (sessionProgress && sessionProgress.episodes) {
            // Merge progress data
            progressData.episodes = { ...progressData.episodes, ...sessionProgress.episodes };
            updateProgressDisplay();
        }
    }
}

function updateProgressDisplay() {
    // Update overall progress with animation
    const totalEpisodes = 12;
    const completedEpisodes = Object.keys(progressData.episodes).filter(ep =>
        progressData.episodes[ep] && progressData.episodes[ep].completed
    ).length;

    const progressPercentage = Math.round((completedEpisodes / totalEpisodes) * 100);

    // Update progress circle (new design with gold color)
    const progressRing = document.querySelector('.progress-ring-fill');
    if (progressRing) {
        const circumference = 2 * Math.PI * 68; // radius = 68 (updated for larger circle)
        const offset = circumference - (progressPercentage / 100) * circumference;
        progressRing.style.strokeDashoffset = offset;
        progressRing.style.stroke = '#FFD700'; // Gold color
    }

    // Update progress text with animation
    const progressText = document.getElementById('progress-percentage');
    if (progressText) {
        animateNumber(progressText, parseInt(progressText.textContent) || 0, progressPercentage, '%');
    }

    const episodesText = document.getElementById('episodes-completed');
    if (episodesText) {
        episodesText.textContent = `${completedEpisodes}/${totalEpisodes} Episodes`;
    }

    // Update episode cards
    updateEpisodeCards();

    // Update stats
    updateStats();
    
    // Sync with user session
    if (window.userSession) {
        window.userSession.updateOverallProgress(progressPercentage, completedEpisodes, totalEpisodes);
    }
}

function animateNumber(element, start, end, suffix = '') {
    const duration = 1000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * easeOut);

        element.textContent = current + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function updateStats() {
    // Update total exercises count
    const totalExercisesElement = document.getElementById('totalExercises');
    if (totalExercisesElement) {
        let totalExercises = 0;
        for (let i = 1; i <= 12; i++) {
            totalExercises += getTotalExercisesForEpisode(i.toString());
        }
        totalExercisesElement.textContent = `${totalExercises}+ Exercises`;
    }
}

function updateEpisodeCards() {
    const episodeCards = document.querySelectorAll('.episode-card');
    episodeCards.forEach(card => {
        const episodeNum = card.dataset.episode;
        const episodeData = progressData.episodes[episodeNum];

        if (episodeData && episodeData.completed) {
            card.classList.add('completed');
            card.classList.remove('locked');

            // Update button
            const button = card.querySelector('.btn-start');
            if (button) {
                button.textContent = '✅ เสร็จแล้ว';
                button.className = 'btn-completed';
            }
        } else {
            // Check if episode should be unlocked
            const shouldUnlock = shouldUnlockEpisode(parseInt(episodeNum));
            if (shouldUnlock) {
                card.classList.remove('locked');
            }
        }

        // Update progress bar within episode card
        updateEpisodeProgress(card, episodeNum);
    });
}

function shouldUnlockEpisode(episodeNum) {
    // All episodes are now unlocked for better user experience
    return true;
}

function updateEpisodeProgress(card, episodeNum) {
    const episodeData = progressData.episodes[episodeNum];
    const progressBar = card.querySelector('.progress-fill');
    const progressText = card.querySelector('.episode-progress span');

    if (progressBar && progressText) {
        const totalExercises = getTotalExercisesForEpisode(episodeNum);
        let completedExercises = 0;

        if (episodeData && episodeData.exercises) {
            completedExercises = Object.keys(episodeData.exercises).filter(ex =>
                episodeData.exercises[ex].completed
            ).length;
        }

        const percentage = Math.round((completedExercises / totalExercises) * 100);
        progressBar.style.width = percentage + '%';
        progressText.textContent = `${completedExercises}/${totalExercises} โจทย์`;
    }
}

function updateLanguageProgress() {
    const languages = ['javascript', 'python', 'golang'];

    languages.forEach(lang => {
        const card = document.querySelector(`[data-language="${lang}"]`);
        if (!card) return;

        const progressBar = card.querySelector('.progress-fill');
        const progressText = card.querySelector('.language-progress span');

        if (progressData.languages && progressData.languages[lang]) {
            const langData = progressData.languages[lang];
            const percentage = langData.total > 0 ? Math.round((langData.completed / langData.total) * 100) : 0;

            if (progressBar) {
                progressBar.style.width = percentage + '%';
            }
            if (progressText) {
                animateNumber(progressText, 0, percentage, '%');
            }
        }
    });
}

function initializeAnimations() {
    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.episode-card, .language-card, .resource-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Add parallax effect to header
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Functions for resource management
function showResources() {
    const resourcesSection = document.getElementById('resources');
    if (resourcesSection) {
        const isVisible = resourcesSection.style.display !== 'none';
        resourcesSection.style.display = isVisible ? 'none' : 'block';

        if (!isVisible) {
            // Animate resources in
            const resourceCards = resourcesSection.querySelectorAll('.resource-card');
            resourceCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }
    }
}

function showProgress() {
    // Create enhanced progress modal
    const modal = createProgressModal();
    document.body.appendChild(modal);

    // Animate modal in
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.progress-modal-content').style.transform = 'scale(1)';
    }, 10);
}

function createProgressModal() {
    const modal = document.createElement('div');
    modal.className = 'progress-modal';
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
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    const completedEpisodes = Object.keys(progressData.episodes).filter(ep =>
        progressData.episodes[ep] && progressData.episodes[ep].completed
    ).length;

    modal.innerHTML = `
        <div class="progress-modal-content" style="
            background: white;
            border-radius: 20px;
            padding: 40px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: scale(0.8);
            transition: transform 0.3s ease;
        ">
            <div style="text-align: center; margin-bottom: 30px;">
                <h2 style="color: #2c3e50; margin-bottom: 10px;">📊 ความคืบหน้าโดยละเอียด</h2>
                <p style="color: #7f8c8d;">รายงานการเรียนรู้ของคุณ</p>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-bottom: 30px;">
                <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 15px;">
                    <div style="font-size: 2em; margin-bottom: 10px;">📚</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${completedEpisodes}/12</div>
                    <div>Episodes</div>
                </div>
                
                <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #4CAF50, #45a049); color: white; border-radius: 15px;">
                    <div style="font-size: 2em; margin-bottom: 10px;">💯</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${window.userSession ? window.userSession.sessionData.exercisesCompleted : 0}</div>
                    <div>Exercises</div>
                </div>
                
                <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #ff9800, #f57c00); color: white; border-radius: 15px;">
                    <div style="font-size: 2em; margin-bottom: 10px;">🔥</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${window.userSession ? window.userSession.sessionData.studyStreak : 0}</div>
                    <div>Day Streak</div>
                </div>
                
                <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #9c27b0, #673ab7); color: white; border-radius: 15px;">
                    <div style="font-size: 2em; margin-bottom: 10px;">🏆</div>
                    <div style="font-size: 1.5em; font-weight: bold;">${window.achievementSystem ? window.achievementSystem.getUnlockedCount() : 0}</div>
                    <div>Achievements</div>
                </div>
            </div>
            
            <div style="text-align: center;">
                <button onclick="this.closest('.progress-modal').remove()" style="
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-size: 1em;
                    font-weight: 600;
                    transition: transform 0.3s ease;
                " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform=''">
                    ปิด
                </button>
            </div>
        </div>
    `;

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    return modal;
}

function openResource(resourceType) {
    const resourceUrls = {
        'glossary': 'resources/glossary.md',
        'cheatsheet-js': 'resources/cheat-sheets/javascript-cheatsheet.md',
        'cheatsheet-py': 'resources/cheat-sheets/python-cheatsheet.md',
        'cheatsheet-go': 'resources/cheat-sheets/golang-cheatsheet.md'
    };

    const url = resourceUrls[resourceType];
    if (url) {
        window.open(url, '_blank');
    }
}

function openResourceSimple(resourceType) {
    const resourceUrls = {
        'glossary': 'resources/glossary.md',
        'cheatsheet-js': 'resources/cheat-sheets/javascript-cheatsheet.md',
        'cheatsheet-py': 'resources/cheat-sheets/python-cheatsheet.md',
        'cheatsheet-go': 'resources/cheat-sheets/golang-cheatsheet.md'
    };

    const url = resourceUrls[resourceType];
    if (url) {
        window.open(url, '_blank');
    }
}

// Enhanced episode completion function
function markEpisodeCompleted(episodeNum, exerciseData = {}) {
    if (!progressData.episodes[episodeNum]) {
        progressData.episodes[episodeNum] = {
            completed: false,
            exercises: {},
            startTime: Date.now()
        };
    }

    // Update exercise data
    Object.assign(progressData.episodes[episodeNum].exercises, exerciseData);

    // Check if episode is completed
    const totalExercises = getTotalExercisesForEpisode(episodeNum);
    const completedExercises = Object.keys(progressData.episodes[episodeNum].exercises).filter(ex =>
        progressData.episodes[episodeNum].exercises[ex].completed
    ).length;

    if (completedExercises >= totalExercises && !progressData.episodes[episodeNum].completed) {
        progressData.episodes[episodeNum].completed = true;
        progressData.episodes[episodeNum].completedTime = Date.now();

        // Trigger achievement
        if (window.achievementSystem) {
            window.achievementSystem.unlockAchievement(`episode_${episodeNum}_completed`);
        }

        // Show completion celebration
        showEpisodeCompletionCelebration(episodeNum);
    }

    saveProgress();
    updateProgressDisplay();

    // Sync with user session
    if (window.userSession) {
        Object.keys(exerciseData).forEach(exerciseId => {
            if (exerciseData[exerciseId].completed) {
                window.userSession.markExerciseCompleted(episodeNum, exerciseId);
            }
        });
    }
}

function showEpisodeCompletionCelebration(episodeNum) {
    const celebration = document.createElement('div');
    celebration.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 4em; margin-bottom: 20px;">🎉</div>
            <h2 style="color: #4CAF50; margin-bottom: 10px;">ยินดีด้วย!</h2>
            <p style="color: #666;">คุณจบ Episode ${episodeNum} แล้ว!</p>
        </div>
    `;

    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: celebrationPop 0.6s ease-out;
    `;

    document.body.appendChild(celebration);

    setTimeout(() => {
        celebration.style.animation = 'celebrationFade 0.5s ease-out';
        setTimeout(() => {
            if (document.body.contains(celebration)) {
                document.body.removeChild(celebration);
            }
        }, 500);
    }, 3000);
}

function getTotalExercisesForEpisode(episodeNum) {
    const exerciseCounts = {
        '1': 5, '2': 3, '3': 7, '4': 10,
        '5': 8, '6': 12, '7': 10, '8': 15,
        '9': 6, '10': 8, '11': 5, '12': 12
    };
    return exerciseCounts[episodeNum] || 5;
}

// Function to update language progress
function updateLanguageExerciseProgress(language, completed, total) {
    if (!progressData.languages) {
        progressData.languages = {};
    }

    if (!progressData.languages[language]) {
        progressData.languages[language] = { completed: 0, total: 0 };
    }

    progressData.languages[language].completed = completed;
    progressData.languages[language].total = total;

    saveProgress();
    updateLanguageProgress();
}

// Add CSS animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
@keyframes slideUp {
    from { transform: translate(-50%, 100px); opacity: 0; }
    to { transform: translate(-50%, 0); opacity: 1; }
}

@keyframes slideDown {
    from { transform: translate(-50%, 0); opacity: 1; }
    to { transform: translate(-50%, 100px); opacity: 0; }
}

@keyframes celebrationPop {
    0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
    50% { transform: translate(-50%, -50%) scale(1.1); }
    100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
}

@keyframes celebrationFade {
    from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    to { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
}
`;

document.head.appendChild(animationStyles);

// Export functions for use in other scripts
window.markEpisodeCompleted = markEpisodeCompleted;
window.updateLanguageExerciseProgress = updateLanguageExerciseProgress;
window.showResources = showResources;
window.showProgress = showProgress;
window.openResource = openResource;