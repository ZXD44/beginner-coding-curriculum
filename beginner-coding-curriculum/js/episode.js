// Episode JavaScript - สำหรับฟังก์ชันทั่วไปของ Episodes

// Global Variables
let episodeData = {
    currentEpisode: 1,
    totalQuestions: 0,
    correctAnswers: 0,
    progress: 0
};

// Initialize Episode
document.addEventListener('DOMContentLoaded', function() {
    initializeEpisode();
    loadEpisodeProgress();
    setupEpisodeEventListeners();
});

// Initialize Episode
function initializeEpisode() {
    console.log('🎯 เริ่มต้น Episode');
    
    // Get episode number from URL or title
    const episodeNumber = getEpisodeNumber();
    episodeData.currentEpisode = episodeNumber;
    
    // Count total questions
    episodeData.totalQuestions = document.querySelectorAll('.question').length;
    
    // Setup navigation
    setupNavigation();
    
    // Setup progress tracking
    setupProgressTracking();
}

// Get Episode Number
function getEpisodeNumber() {
    // Try to get from URL
    const path = window.location.pathname;
    const match = path.match(/ep(\d+)/);
    if (match) {
        return parseInt(match[1]);
    }
    
    // Try to get from title
    const title = document.title;
    const titleMatch = title.match(/Episode (\d+)/);
    if (titleMatch) {
        return parseInt(titleMatch[1]);
    }
    
    return 1; // Default
}

// Setup Navigation
function setupNavigation() {
    const homeBtn = document.querySelector('.nav-home');
    const nextBtn = document.querySelector('.nav-next');
    
    if (homeBtn) {
        homeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('คุณต้องการกลับไปหน้าหลักใช่ไหม? ความคืบหน้าจะถูกบันทึกไว้')) {
                window.location.href = '../../index.html';
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            const progress = getEpisodeProgress();
            if (progress < 80) {
                e.preventDefault();
                if (confirm('คุณยังทำไม่ครบ 80% ต้องการไป Episode ถัดไปใช่ไหม?')) {
                    // Allow navigation
                    return true;
                }
            }
        });
    }
}

// Setup Progress Tracking
function setupProgressTracking() {
    // Track scroll progress
    window.addEventListener('scroll', updateScrollProgress);
    
    // Track time spent
    startTimeTracking();
    
    // Auto-save progress every 30 seconds
    setInterval(saveEpisodeProgress, 30000);
}

// Update Scroll Progress
function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Update reading progress (separate from quiz progress)
    const readingProgress = Math.min(scrollPercent, 100);
    updateReadingProgress(readingProgress);
}

// Update Reading Progress
function updateReadingProgress(progress) {
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (progressBar && progress > episodeData.progress) {
        // Only update if it's higher than current progress
        const combinedProgress = Math.max(progress * 0.3, episodeData.progress);
        progressBar.style.width = combinedProgress + '%';
        
        if (progressText) {
            progressText.innerHTML = `<span id="progress-percentage">${Math.round(combinedProgress)}%</span> เสร็จแล้ว`;
        }
    }
}

// Start Time Tracking
function startTimeTracking() {
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', function() {
        const timeSpent = Date.now() - startTime;
        localStorage.setItem(`ep${episodeData.currentEpisode}-time`, timeSpent);
    });
}

// Setup Episode Event Listeners
function setupEpisodeEventListeners() {
    // Code block copy functionality
    setupCodeBlockCopy();
    
    // Tab switching
    setupTabSwitching();
    
    // Keyboard shortcuts
    setupKeyboardShortcuts();
    
    // Auto-save form inputs
    setupAutoSave();
}

// Setup Code Block Copy
function setupCodeBlockCopy() {
    document.querySelectorAll('.code-block').forEach(block => {
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = '📋 Copy';
        copyBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 60px;
            background: #4a5568;
            color: white;
            border: none;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8em;
            cursor: pointer;
            opacity: 0.7;
            transition: opacity 0.3s;
        `;
        
        copyBtn.addEventListener('click', function() {
            const code = block.querySelector('code').textContent;
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.innerHTML = '✅ Copied!';
                setTimeout(() => {
                    copyBtn.innerHTML = '📋 Copy';
                }, 2000);
            });
        });
        
        block.style.position = 'relative';
        block.appendChild(copyBtn);
        
        block.addEventListener('mouseenter', () => copyBtn.style.opacity = '1');
        block.addEventListener('mouseleave', () => copyBtn.style.opacity = '0.7');
    });
}

// Setup Tab Switching
function setupTabSwitching() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const language = this.textContent.toLowerCase();
            showExample(language);
        });
    });
}

// Setup Keyboard Shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl + Enter to go to next episode
        if (e.ctrlKey && e.key === 'Enter') {
            const nextBtn = document.querySelector('.nav-next');
            if (nextBtn) nextBtn.click();
        }
        
        // Ctrl + Home to go back to main page
        if (e.ctrlKey && e.key === 'Home') {
            window.location.href = '../../index.html';
        }
        
        // Number keys 1-3 to switch language tabs
        if (e.key >= '1' && e.key <= '3') {
            const tabs = document.querySelectorAll('.tab-btn');
            const index = parseInt(e.key) - 1;
            if (tabs[index]) {
                tabs[index].click();
            }
        }
    });
}

// Setup Auto Save
function setupAutoSave() {
    document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.addEventListener('change', function() {
            saveEpisodeProgress();
        });
    });
}

// Get Episode Progress
function getEpisodeProgress() {
    const correctAnswers = document.querySelectorAll('.result .correct').length;
    const totalQuestions = document.querySelectorAll('.question').length;
    
    if (totalQuestions === 0) return 0;
    
    return Math.round((correctAnswers / totalQuestions) * 100);
}

// Update Episode Progress
function updateEpisodeProgress() {
    const progress = getEpisodeProgress();
    episodeData.progress = progress;
    
    const progressBar = document.getElementById('episode-progress');
    const progressText = document.getElementById('progress-percentage');
    
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
    
    if (progressText) {
        progressText.textContent = progress + '%';
    }
    
    // Update main progress
    updateMainProgress();
    
    // Check completion
    if (progress === 100) {
        markEpisodeComplete();
    }
    
    return progress;
}

// Update Main Progress
function updateMainProgress() {
    const mainProgress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
    const episodeKey = `ep${episodeData.currentEpisode}`;
    
    if (!mainProgress.episodes) {
        mainProgress.episodes = {};
    }
    
    mainProgress.episodes[episodeKey] = {
        progress: episodeData.progress,
        completed: episodeData.progress === 100,
        lastAccessed: new Date().toISOString()
    };
    
    localStorage.setItem('courseProgress', JSON.stringify(mainProgress));
}

// Mark Episode Complete
function markEpisodeComplete() {
    const episodeKey = `ep${episodeData.currentEpisode}`;
    localStorage.setItem(`${episodeKey}-completed`, 'true');
    localStorage.setItem(`${episodeKey}-completedAt`, new Date().toISOString());
    
    // Show completion animation
    showCompletionAnimation();
    
    // Unlock next episode
    unlockNextEpisode();
}

// Show Completion Animation
function showCompletionAnimation() {
    const animation = document.createElement('div');
    animation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: celebrationPop 0.6s ease-out;
    `;
    
    animation.innerHTML = `
        <div style="font-size: 3em; margin-bottom: 10px;">🎉</div>
        <h3 style="margin-bottom: 10px;">ยินดีด้วย!</h3>
        <p>คุณทำ Episode ${episodeData.currentEpisode} เสร็จแล้ว!</p>
    `;
    
    document.body.appendChild(animation);
    
    // Add celebration CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes celebrationPop {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
            50% { transform: translate(-50%, -50%) scale(1.1); }
            100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 3 seconds
    setTimeout(() => {
        animation.remove();
        style.remove();
    }, 3000);
}

// Unlock Next Episode
function unlockNextEpisode() {
    const nextEpisode = episodeData.currentEpisode + 1;
    if (nextEpisode <= 12) {
        localStorage.setItem(`ep${nextEpisode}-unlocked`, 'true');
    }
}

// Load Episode Progress
function loadEpisodeProgress() {
    const episodeKey = `ep${episodeData.currentEpisode}`;
    const savedProgress = localStorage.getItem(`${episodeKey}-progress`);
    
    if (savedProgress) {
        episodeData.progress = parseInt(savedProgress);
        
        const progressBar = document.getElementById('episode-progress');
        const progressText = document.getElementById('progress-percentage');
        
        if (progressBar) {
            progressBar.style.width = episodeData.progress + '%';
        }
        
        if (progressText) {
            progressText.textContent = episodeData.progress + '%';
        }
    }
    
    // Load saved answers
    loadSavedAnswers();
}

// Load Saved Answers
function loadSavedAnswers() {
    const episodeKey = `ep${episodeData.currentEpisode}`;
    const savedAnswers = JSON.parse(localStorage.getItem(`${episodeKey}-answers`) || '{}');
    
    Object.keys(savedAnswers).forEach(questionName => {
        const input = document.querySelector(`input[name="${questionName}"][value="${savedAnswers[questionName]}"]`);
        if (input) {
            input.checked = true;
            
            // Trigger answer check if it was correct
            const questionNumber = questionName.replace('q', '');
            const resultDiv = document.getElementById(`result${questionNumber}`);
            if (resultDiv && resultDiv.querySelector('.correct')) {
                episodeData.correctAnswers++;
            }
        }
    });
}

// Save Episode Progress
function saveEpisodeProgress() {
    const episodeKey = `ep${episodeData.currentEpisode}`;
    
    // Save progress
    localStorage.setItem(`${episodeKey}-progress`, episodeData.progress);
    
    // Save answers
    const answers = {};
    document.querySelectorAll('input[type="radio"]:checked').forEach(input => {
        answers[input.name] = input.value;
    });
    localStorage.setItem(`${episodeKey}-answers`, JSON.stringify(answers));
    
    // Save timestamp
    localStorage.setItem(`${episodeKey}-lastSaved`, new Date().toISOString());
}

// Show Hint
function showHint(questionNumber, hintText) {
    const question = document.querySelector(`#result${questionNumber}`).closest('.question');
    let hintDiv = question.querySelector('.hint');
    
    if (!hintDiv) {
        hintDiv = document.createElement('div');
        hintDiv.className = 'hint';
        hintDiv.style.cssText = `
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 8px;
            padding: 10px;
            margin-top: 10px;
            color: #856404;
        `;
        question.appendChild(hintDiv);
    }
    
    hintDiv.innerHTML = `💡 <strong>คำใบ้:</strong> ${hintText}`;
}

// Export functions for global access
window.updateEpisodeProgress = updateEpisodeProgress;
window.showHint = showHint;
window.getEpisodeProgress = getEpisodeProgress;