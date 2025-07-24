/**
 * Test Content and Progress System
 * ทดสอบเนื้อหาและระบบติดตามความคืบหน้า
 */

const fs = require('fs');
const path = require('path');
const ContentValidator = require('./content-validator');
const TestRunner = require('./run-all-tests');

class ContentAndProgressTester {
    constructor() {
        this.basePath = path.join(__dirname, '..');
        this