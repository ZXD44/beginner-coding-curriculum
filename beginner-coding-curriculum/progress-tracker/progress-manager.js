const fs = require('fs');
const path = require('path');

class ProgressManager {
    constructor() {
        this.progressDir = path.join(__dirname);
        this.overallProgressFile = path.join(this.progressDir, 'overall-progress.json');
        this.languageProgressFiles = {
            javascript: path.join(this.progressDir, 'javascript-progress.json'),
            python: path.join(this.progressDir, 'python-progress.json'),
            golang: path.join(this.progressDir, 'golang-progress.json')
        };
    }

    /**
     * อ่านไฟล์ progress JSON
     * @param {string} filePath - path ของไฟล์ที่ต้องการอ่าน
     * @returns {Object} ข้อมูล progress
     */
    readProgressFile(filePath) {
        try {
            if (!fs.existsSync(filePath)) {
                throw new Error(`Progress file not found: ${filePath}`);
            }
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error(`Error reading progress file ${filePath}:`, error.message);
            return null;
        }
    }

    /**
     * เขียนไฟล์ progress JSON
     * @param {string} filePath - path ของไฟล์ที่ต้องการเขียน
     * @param {Object} data - ข้อมูลที่ต้องการบันทึก
     * @returns {boolean} สถานะการบันทึก
     */
    writeProgressFile(filePath, data) {
        try {
            // อัพเดท lastUpdated timestamp
            data.lastUpdated = new Date().toISOString();
            
            const jsonData = JSON.stringify(data, null, 2);
            fs.writeFileSync(filePath, jsonData, 'utf8');
            return true;
        } catch (error) {
            console.error(`Error writing progress file ${filePath}:`, error.message);
            return false;
        }
    }

    /**
     * อ่านความคืบหน้าโดยรวม
     * @returns {Object} ข้อมูลความคืบหน้าโดยรวม
     */
    getOverallProgress() {
        return this.readProgressFile(this.overallProgressFile);
    }

    /**
     * อ่านความคืบหน้าของภาษาเฉพาะ
     * @param {string} language - ชื่อภาษา (javascript, python, golang)
     * @returns {Object} ข้อมูลความคืบหน้าของภาษา
     */
    getLanguageProgress(language) {
        const filePath = this.languageProgressFiles[language];
        if (!filePath) {
            console.error(`Unsupported language: ${language}`);
            return null;
        }
        return this.readProgressFile(filePath);
    }

    /**
     * คำนวณเปอร์เซ็นต์ความคืบหน้า
     * @param {number} completed - จำนวนที่เสร็จแล้ว
     * @param {number} total - จำนวนทั้งหมด
     * @returns {number} เปอร์เซ็นต์ความคืบหน้า (0-100)
     */
    calculateProgressPercentage(completed, total) {
        if (total === 0) return 0;
        return Math.round((completed / total) * 100);
    }

    /**
     * คำนวณความคืบหน้าของ episode
     * @param {Object} episodeData - ข้อมูล episode
     * @returns {number} เปอร์เซ็นต์ความคืบหน้าของ episode
     */
    calculateEpisodeProgress(episodeData) {
        if (episodeData.completed) return 100;
        return this.calculateProgressPercentage(episodeData.exercises, episodeData.totalExercises);
    }

    /**
     * อัพเดทความคืบหน้าเมื่อทำแบบฝึกหัดเสร็จ
     * @param {string} language - ภาษาที่ทำแบบฝึกหัด
     * @param {string} episodeId - ID ของ episode (เช่น 'ep01')
     * @param {number} exerciseScore - คะแนนที่ได้จากแบบฝึกหัด (0-100)
     * @returns {boolean} สถานะการอัพเดท
     */
    updateExerciseProgress(language, episodeId, exerciseScore = 100) {
        try {
            // อัพเดทความคืบหน้าของภาษาเฉพาะ
            const languageProgress = this.getLanguageProgress(language);
            if (!languageProgress) return false;

            const episode = languageProgress.episodeProgress[episodeId];
            if (!episode) {
                console.error(`Episode ${episodeId} not found`);
                return false;
            }

            // เพิ่มจำนวนแบบฝึกหัดที่ทำเสร็จ
            episode.exercises = Math.min(episode.exercises + 1, episode.totalExercises);
            episode.score = Math.max(episode.score, exerciseScore);
            episode.lastAccessed = new Date().toISOString();

            // ตรวจสอบว่า episode เสร็จสิ้นหรือไม่
            if (episode.exercises >= episode.totalExercises) {
                episode.completed = true;
                languageProgress.completedEpisodes++;
                languageProgress.currentEpisode = Math.min(languageProgress.currentEpisode + 1, languageProgress.totalEpisodes);
            }

            // คำนวณความคืบหน้าโดยรวมของภาษา
            languageProgress.completedExercises = Object.values(languageProgress.episodeProgress)
                .reduce((total, ep) => total + ep.exercises, 0);
            
            languageProgress.overallProgress = this.calculateProgressPercentage(
                languageProgress.completedExercises, 
                languageProgress.totalExercises
            );

            // คำนวณคะแนนเฉลี่ย
            const completedEpisodes = Object.values(languageProgress.episodeProgress)
                .filter(ep => ep.completed);
            
            if (completedEpisodes.length > 0) {
                languageProgress.averageScore = Math.round(
                    completedEpisodes.reduce((total, ep) => total + ep.score, 0) / completedEpisodes.length
                );
            }

            // บันทึกความคืบหน้าของภาษา
            const languageFilePath = this.languageProgressFiles[language];
            if (!this.writeProgressFile(languageFilePath, languageProgress)) {
                return false;
            }

            // อัพเดทความคืบหน้าโดยรวม
            this.updateOverallProgress();

            return true;
        } catch (error) {
            console.error('Error updating exercise progress:', error.message);
            return false;
        }
    }

    /**
     * อัพเดทความคืบหน้าโดยรวมจากทุกภาษา
     * @returns {boolean} สถานะการอัพเดท
     */
    updateOverallProgress() {
        try {
            const overallProgress = this.getOverallProgress();
            if (!overallProgress) return false;

            let totalCompletedExercises = 0;
            let totalCompletedEpisodes = 0;
            let totalExercises = 0;

            // รวมข้อมูลจากทุกภาษา
            for (const language of ['javascript', 'python', 'golang']) {
                const languageProgress = this.getLanguageProgress(language);
                if (languageProgress) {
                    totalCompletedExercises += languageProgress.completedExercises;
                    totalCompletedEpisodes += languageProgress.completedEpisodes;
                    totalExercises += languageProgress.totalExercises;
                }
            }

            // อัพเดทข้อมูลโดยรวม
            overallProgress.completedExercises = totalCompletedExercises;
            overallProgress.overallProgress = this.calculateProgressPercentage(
                totalCompletedExercises, 
                totalExercises * 3 // คูณ 3 เพราะมี 3 ภาษา
            );

            // อัพเดท episode progress โดยรวม (ใช้ค่าเฉลี่ยจาก 3 ภาษา)
            for (const episodeId in overallProgress.episodeProgress) {
                let totalEpisodeExercises = 0;
                let totalEpisodeCompleted = 0;
                let episodeCompletedCount = 0;

                for (const language of ['javascript', 'python', 'golang']) {
                    const languageProgress = this.getLanguageProgress(language);
                    if (languageProgress && languageProgress.episodeProgress[episodeId]) {
                        const episode = languageProgress.episodeProgress[episodeId];
                        totalEpisodeExercises += episode.exercises;
                        if (episode.completed) {
                            episodeCompletedCount++;
                        }
                    }
                }

                overallProgress.episodeProgress[episodeId].exercises = Math.round(totalEpisodeExercises / 3);
                overallProgress.episodeProgress[episodeId].completed = episodeCompletedCount >= 2; // ถ้าเสร็จ 2 ใน 3 ภาษา
            }

            // นับจำนวน episode ที่เสร็จแล้ว
            overallProgress.completedEpisodes = Object.values(overallProgress.episodeProgress)
                .filter(ep => ep.completed).length;

            // หา episode ปัจจุบัน
            for (let i = 1; i <= overallProgress.totalEpisodes; i++) {
                const episodeId = `ep${i.toString().padStart(2, '0')}`;
                if (!overallProgress.episodeProgress[episodeId].completed) {
                    overallProgress.currentEpisode = i;
                    break;
                }
            }

            return this.writeProgressFile(this.overallProgressFile, overallProgress);
        } catch (error) {
            console.error('Error updating overall progress:', error.message);
            return false;
        }
    }

    /**
     * รีเซ็ตความคืบหน้าทั้งหมด
     * @returns {boolean} สถานะการรีเซ็ต
     */
    resetAllProgress() {
        try {
            // รีเซ็ตความคืบหน้าโดยรวม
            const overallProgress = this.getOverallProgress();
            if (overallProgress) {
                overallProgress.completedEpisodes = 0;
                overallProgress.currentEpisode = 1;
                overallProgress.overallProgress = 0;
                overallProgress.completedExercises = 0;

                for (const episodeId in overallProgress.episodeProgress) {
                    overallProgress.episodeProgress[episodeId].completed = false;
                    overallProgress.episodeProgress[episodeId].score = 0;
                    overallProgress.episodeProgress[episodeId].exercises = 0;
                }

                this.writeProgressFile(this.overallProgressFile, overallProgress);
            }

            // รีเซ็ตความคืบหน้าของแต่ละภาษา
            for (const language of ['javascript', 'python', 'golang']) {
                const languageProgress = this.getLanguageProgress(language);
                if (languageProgress) {
                    languageProgress.completedEpisodes = 0;
                    languageProgress.currentEpisode = 1;
                    languageProgress.overallProgress = 0;
                    languageProgress.completedExercises = 0;
                    languageProgress.totalTimeSpent = 0;
                    languageProgress.averageScore = 0;

                    for (const episodeId in languageProgress.episodeProgress) {
                        const episode = languageProgress.episodeProgress[episodeId];
                        episode.completed = false;
                        episode.score = 0;
                        episode.exercises = 0;
                        episode.timeSpent = 0;
                        episode.lastAccessed = null;
                    }

                    const filePath = this.languageProgressFiles[language];
                    this.writeProgressFile(filePath, languageProgress);
                }
            }

            return true;
        } catch (error) {
            console.error('Error resetting progress:', error.message);
            return false;
        }
    }

    /**
     * ดูสถิติความคืบหน้า
     * @returns {Object} สถิติความคืบหน้า
     */
    getProgressStats() {
        try {
            const overallProgress = this.getOverallProgress();
            const stats = {
                overall: overallProgress,
                languages: {}
            };

            for (const language of ['javascript', 'python', 'golang']) {
                stats.languages[language] = this.getLanguageProgress(language);
            }

            return stats;
        } catch (error) {
            console.error('Error getting progress stats:', error.message);
            return null;
        }
    }
}

module.exports = ProgressManager;