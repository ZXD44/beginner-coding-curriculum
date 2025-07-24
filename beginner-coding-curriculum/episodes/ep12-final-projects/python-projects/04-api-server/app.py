#!/usr/bin/env python3
"""
API Server ด้วย Flask - โปรเจกต์จบหลักสูตร
REST API Server ที่สามารถใช้งานได้จริง

Author: Beginner Coding Curriculum
Version: 1.0
"""

from flask import Flask, request, jsonify
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
import sqlite3
import os
from datetime import datetime, timedelta
import json
from pathlib import Path

# สร้าง Flask app
app = Flask(__name__)

# การตั้งค่า
app.config['JWT_SECRET_KEY'] = 'your-secret-key-change-this-in-production'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=1)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# เปิดใช้งาน JWT และ CORS
jwt = JWTManager(app)
CORS(app)

# สร้างโฟลเดอร์ที่จำเป็น
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs('data', exist_ok=True)

# ประเภทไฟล์ที่อนุญาต
ALLOWE