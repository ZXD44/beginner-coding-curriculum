// Resources Management System
// จัดการทรัพยากรเสริมสำหรับการเรียนรู้

// ข้อมูลทรัพยากร
const resourcesData = {
    'glossary': {
        title: 'คำศัพท์ทางเทคนิค',
        description: 'รวมคำศัพท์ที่ใช้ในการเขียนโปรแกรม พร้อมระบบค้นหาและกรองข้อมูล',
        icon: '📝',
        badge: 'คำศัพท์',
        badgeColor: '#3498db',
        url: 'resources/glossary.html',
        stats: [
            { icon: 'fas fa-book', text: '100+ คำ' },
            { icon: 'fas fa-language', text: 'ไทย-อังกฤษ' }
        ],
        examples: [
            { term: 'Algorithm', definition: 'ขั้นตอนวิธีการแก้ปัญหา' },
            { term: 'Variable', definition: 'ตัวแปรที่เก็บค่าข้อมูล' },
            { term: 'Function', definition: 'ชุดคำสั่งที่ทำงานเฉพาะอย่าง' }
        ]
    },
    'cheatsheet-js': {
        title: 'JavaScript Cheat Sheet',
        description: 'สรุปคำสั่งและ syntax ที่ใช้บ่อยใน JavaScript พร้อมตัวอย่างแบบโต้ตอบ',
        icon: '🟨',
        badge: 'JavaScript',
        badgeColor: '#f1c40f',
        url: 'resources/cheat-sheets/javascript-cheatsheet.html',
        stats: [
            { icon: 'fas fa-code', text: 'พื้นฐาน' },
            { icon: 'fas fa-file-code', text: 'สำหรับมือใหม่' }
        ],
        examples: [
            { code: 'let name = "John";', description: 'ประกาศตัวแปร' },
            { code: 'console.log("Hello");', description: 'แสดงข้อความ' },
            { code: 'if (x > 10) { ... }', description: 'เงื่อนไข' }
        ]
    },
    'cheatsheet-py': {
        title: 'Python Cheat Sheet',
        description: 'สรุปคำสั่งและ syntax ที่ใช้บ่อยใน Python พร้อม Python REPL แบบโต้ตอบ',
        icon: '🐍',
        badge: 'Python',
        badgeColor: '#2ecc71',
        url: 'resources/cheat-sheets/python-cheatsheet.html',
        stats: [
            { icon: 'fas fa-code', text: 'พื้นฐาน' },
            { icon: 'fas fa-file-code', text: 'สำหรับมือใหม่' }
        ],
        examples: [
            { code: 'name = "John"', description: 'ประกาศตัวแปร' },
            { code: 'print("Hello")', description: 'แสดงข้อความ' },
            { code: 'if x > 10:', description: 'เงื่อนไข' }
        ]
    },
    'cheatsheet-go': {
        title: 'Golang Cheat Sheet',
        description: 'สรุปคำสั่งและ syntax ที่ใช้บ่อยใน Golang พร้อม Go Playground แบบโต้ตอบ',
        icon: '🐹',
        badge: 'Golang',
        badgeColor: '#3498db',
        url: 'resources/cheat-sheets/golang-cheatsheet.html',
        stats: [
            { icon: 'fas fa-code', text: 'พื้นฐาน' },
            { icon: 'fas fa-file-code', text: 'สำหรับมือใหม่' }
        ],
        examples: [
            { code: 'var name string = "John"', description: 'ประกาศตัวแปร' },
            { code: 'fmt.Println("Hello")', description: 'แสดงข้อความ' },
            { code: 'if x > 10 { ... }', description: 'เงื่อนไข' }
        ]
    }
};

// แสดงทรัพยากรในรูปแบบที่เข้าใจง่าย
function openResourceSimple(resourceType) {
    const resource = resourcesData[resourceType];
    if (!resource) return;

    // สร้าง modal container
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 opacity-0 transition-opacity duration-300';

    // สร้างเนื้อหา modal ด้วย Tailwind CSS
    modal.innerHTML = `
        <div class="bg-slate-medium border-2 border-emerald-soft rounded-3xl w-11/12 max-w-4xl max-h-[85vh] flex flex-col transform scale-75 transition-transform duration-300 overflow-hidden shadow-2xl">
            <!-- Header -->
            <div class="bg-gradient-to-r from-emerald-soft to-cyan-soft text-slate-dark px-8 py-6 flex justify-between items-center">
                <div class="flex items-center gap-4">
                    <div class="text-4xl animate-bounce">${resource.icon}</div>
                    <h2 class="text-2xl font-bold font-kanit">${resource.title}</h2>
                </div>
                <button class="close-modal-btn bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 hover:scale-110">
                    ×
                </button>
            </div>
            <!-- Body -->
            <div class="flex-1 p-8 overflow-y-auto bg-slate-dark">
                <!-- Description Section -->
                <div class="mb-8 pb-6 border-b border-slate-light">
                    <p class="text-lg text-gray-text mb-6 font-kanit leading-relaxed">${resource.description}</p>
                    
                    <div class="flex flex-wrap gap-4">
                        ${resource.stats.map(stat => `
                            <div class="flex items-center gap-2 bg-emerald-soft bg-opacity-20 px-4 py-2 rounded-full border border-emerald-soft text-emerald-bright font-medium text-sm hover:bg-opacity-30 transition-all duration-300">
                                <i class="${stat.icon}"></i>
                                <span class="font-kanit">${stat.text}</span>
                            </div>
                        `).join('')}
                        
                        <div class="flex items-center gap-2 bg-purple-soft px-4 py-2 rounded-full text-white font-medium text-sm hover:bg-purple-bright transition-all duration-300">
                            <span class="font-kanit">${resource.badge}</span>
                        </div>
                    </div>
                </div>
                
                <!-- Examples Section -->
                <div class="mb-8">
                    <h3 class="text-2xl font-semibold text-gray-text mb-6 font-kanit flex items-center gap-3">
                        <span class="text-3xl">💡</span> ตัวอย่างที่ใช้บ่อย
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        ${resource.examples.map(example => `
                            <div class="bg-slate-medium border border-slate-light rounded-xl p-4 hover:border-emerald-soft transition-all duration-300 hover:shadow-lg hover:shadow-emerald-soft/20">
                                ${example.code ? `
                                    <div class="bg-slate-dark border border-slate-light rounded-lg p-3 mb-3 font-mono text-sm text-emerald-bright overflow-x-auto">
                                        <code>${example.code}</code>
                                    </div>
                                    <p class="text-gray-muted text-sm font-kanit leading-relaxed">${example.description}</p>
                                ` : `
                                    <div class="space-y-2">
                                        <div class="flex flex-col sm:flex-row sm:justify-between gap-2">
                                            <strong class="text-gray-text font-kanit text-sm">${example.term}</strong>
                                            <span class="text-gray-muted text-sm font-kanit">${example.definition}</span>
                                        </div>
                                    </div>
                                `}
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button onclick="window.open('${resource.url}', '_blank')" class="bg-gradient-to-r from-emerald-soft to-cyan-soft text-slate-dark px-8 py-4 rounded-full font-semibold text-lg font-kanit flex items-center gap-3 hover:from-emerald-bright hover:to-cyan-bright transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-emerald-soft/40 group">
                        <i class="fas fa-external-link-alt group-hover:rotate-12 transition-transform duration-300"></i>
                        <span>ดูเนื้อหาทั้งหมด</span>
                    </button>
                    
                    <button onclick="copyResourceLink('${resource.url}')" class="border-2 border-purple-soft text-purple-bright px-6 py-3 rounded-full font-medium font-kanit flex items-center gap-2 hover:bg-purple-soft hover:text-slate-dark transition-all duration-300 hover:-translate-y-1">
                        <i class="fas fa-copy"></i>
                        <span>คัดลอกลิงก์</span>
                    </button>
                </div>
                
                <!-- Tips Section -->
                <div class="mt-8 bg-gradient-to-r from-amber-soft/20 to-emerald-soft/20 border border-amber-soft rounded-xl p-4">
                    <div class="flex items-start gap-3">
                        <div class="text-2xl">💡</div>
                        <div>
                            <h4 class="text-amber-bright font-semibold font-kanit mb-2">เคล็ดลับการใช้งาน</h4>
                            <p class="text-gray-text text-sm font-kanit leading-relaxed">
                                ${getResourceTip(resourceType)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Animation
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
        modal.querySelector('div').classList.remove('scale-75');
        modal.querySelector('div').classList.add('scale-100');
    }, 10);

    // Event listeners
    const closeModal = () => {
        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0');
        modal.querySelector('div').classList.remove('scale-100');
        modal.querySelector('div').classList.add('scale-75');
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    };

    modal.querySelector('.close-modal-btn').addEventListener('click', closeModal);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// ฟังก์ชันคัดลอกลิงก์
function copyResourceLink(url) {
    const fullUrl = window.location.origin + '/' + url;
    navigator.clipboard.writeText(fullUrl).then(() => {
        showNotification('คัดลอกลิงก์เรียบร้อยแล้ว! 📋', 'success');
    }).catch(() => {
        showNotification('ไม่สามารถคัดลอกลิงก์ได้ 😅', 'error');
    });
}

// ฟังก์ชันแสดงการแจ้งเตือน
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-emerald-soft' : type === 'error' ? 'bg-red-500' : 'bg-cyan-soft';

    notification.className = `fixed top-4 right-4 ${bgColor} text-slate-dark px-6 py-3 rounded-full font-kanit font-medium shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.remove('translate-x-full');
        notification.classList.add('translate-x-0');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('translate-x-0');
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ฟังก์ชันให้เคล็ดลับตามประเภททรัพยากร
function getResourceTip(resourceType) {
    const tips = {
        'glossary': 'ใช้ Ctrl+F เพื่อค้นหาคำศัพท์ที่ต้องการได้อย่างรวดเร็ว และลองจำคำศัพท์ที่ใช้บ่อยเพื่อความคล่องตัวในการเขียนโค้ด',
        'cheatsheet-js': 'เก็บ Cheat Sheet นี้ไว้เป็น Bookmark และฝึกเขียนโค้ดตามตัวอย่างเพื่อจำได้ดีขึ้น',
        'cheatsheet-py': 'Python มี syntax ที่อ่านง่าย ลองเปรียบเทียบกับภาษาอื่นเพื่อเข้าใจความแตกต่าง',
        'cheatsheet-go': 'Golang เน้นความเรียบง่ายและประสิทธิภาพ ลองเขียนโปรแกรมเล็กๆ เพื่อทำความเข้าใจ'
    };
    return tips[resourceType] || 'ศึกษาเนื้อหาอย่างสม่ำเสมอและลองปฏิบัติจริงเพื่อความเข้าใจที่ดีขึ้น';
}

// เพิ่ม Tailwind CSS และ Custom Styles
document.addEventListener('DOMContentLoaded', function () {
    // เพิ่ม Tailwind CSS ถ้ายังไม่มี
    if (!document.querySelector('script[src*="tailwindcss"]')) {
        const tailwindScript = document.createElement('script');
        tailwindScript.src = 'https://cdn.tailwindcss.com';
        document.head.appendChild(tailwindScript);
    }

    // เพิ่ม Google Fonts Kanit ถ้ายังไม่มี
    if (!document.querySelector('link[href*="Kanit"]')) {
        const fontLink = document.createElement('link');
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700&display=swap';
        fontLink.rel = 'stylesheet';
        document.head.appendChild(fontLink);
    }

    // Custom CSS สำหรับ Resource Cards
    const style = document.createElement('style');
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700&display=swap');
        
        .resource-card.modern {
            font-family: 'Kanit', sans-serif;
            background: rgba(30, 41, 59, 0.8);
            backdrop-filter: blur(10px);
            border-radius: 24px;
            border: 2px solid #334155;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
            position: relative;
            display: flex;
            flex-direction: column;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        
        .resource-card.modern::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.1), transparent);
            transition: left 0.5s ease;
        }
        
        .resource-card.modern:hover::before {
            left: 100%;
        }
        
        .resource-card.modern:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 20px 40px rgba(16, 185, 129, 0.3);
            border-color: #10b981;
        }
        
        .resource-header {
            padding: 24px;
            background: linear-gradient(135deg, #10b981, #06b6d4);
            color: #0f172a;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: relative;
            overflow: hidden;
        }
        
        .resource-header::after {
            content: '';
            position: absolute;
            top: 0;
            right: 0;
            width: 100px;
            height: 100%;
            background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1));
            transform: translateX(100px);
            transition: transform 0.3s ease;
        }
        
        .resource-card.modern:hover .resource-header::after {
            transform: translateX(-100px);
        }
        
        .resource-icon {
            font-size: 2.5em;
            transition: transform 0.3s ease;
        }
        
        .resource-card.modern:hover .resource-icon {
            transform: scale(1.1) rotate(5deg);
        }
        
        .resource-badge {
            background: rgba(15, 23, 42, 0.3);
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 0.8em;
            font-weight: 600;
            color: #0f172a;
            transition: all 0.3s ease;
        }
        
        .resource-badge.js {
            background: #f59e0b;
            color: #0f172a;
            box-shadow: 0 0 10px rgba(245, 158, 11, 0.3);
        }
        
        .resource-badge.python {
            background: #10b981;
            color: #0f172a;
            box-shadow: 0 0 10px rgba(16, 185, 129, 0.3);
        }
        
        .resource-badge.golang {
            background: #06b6d4;
            color: #0f172a;
            box-shadow: 0 0 10px rgba(6, 182, 212, 0.3);
        }
        
        .resource-content {
            padding: 24px;
            flex: 1;
            display: flex;
            flex-direction: column;
            background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
        }
        
        .resource-content h5 {
            font-size: 1.3em;
            margin-bottom: 12px;
            color: #e2e8f0;
            font-weight: 600;
            line-height: 1.4;
        }
        
        .resource-content p {
            color: #94a3b8;
            margin-bottom: 20px;
            flex: 1;
            line-height: 1.6;
            font-size: 0.95em;
        }
        
        .resource-stats {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
        }
        
        .resource-stats span {
            display: flex;
            align-items: center;
            gap: 6px;
            background: rgba(16, 185, 129, 0.15);
            padding: 8px 12px;
            border-radius: 20px;
            font-size: 0.8em;
            color: #34d399;
            border: 1px solid #10b981;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .resource-stats span:hover {
            background: rgba(16, 185, 129, 0.25);
            transform: translateY(-2px);
        }
        
        /* Scrollbar Styling */
        .resource-modal ::-webkit-scrollbar {
            width: 8px;
        }
        
        .resource-modal ::-webkit-scrollbar-track {
            background: #1e293b;
            border-radius: 4px;
        }
        
        .resource-modal ::-webkit-scrollbar-thumb {
            background: #334155;
            border-radius: 4px;
        }
        
        .resource-modal ::-webkit-scrollbar-thumb:hover {
            background: #10b981;
        }
    `;
    document.head.appendChild(style);
});

// Export functions
window.openResourceSimple = openResourceSimple;