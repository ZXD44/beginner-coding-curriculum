// Resources Management System
// จัดการทรัพยากรเสริมสำหรับการเรียนรู้

// ข้อมูลทรัพยากร
const resourcesData = {
    'glossary': {
        title: 'คำศัพท์ทางเทคนิค',
        description: 'รวมคำศัพท์ที่ใช้ในการเขียนโปรแกรม',
        icon: '📝',
        badge: 'คำศัพท์',
        badgeColor: '#3498db',
        url: 'resources/glossary.md',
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
        description: 'สรุปคำสั่งและ syntax ที่ใช้บ่อยใน JavaScript',
        icon: '🟨',
        badge: 'JavaScript',
        badgeColor: '#f1c40f',
        url: 'resources/cheat-sheets/javascript-cheatsheet.md',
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
        description: 'สรุปคำสั่งและ syntax ที่ใช้บ่อยใน Python',
        icon: '🐍',
        badge: 'Python',
        badgeColor: '#2ecc71',
        url: 'resources/cheat-sheets/python-cheatsheet.md',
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
        description: 'สรุปคำสั่งและ syntax ที่ใช้บ่อยใน Golang',
        icon: '🐹',
        badge: 'Golang',
        badgeColor: '#3498db',
        url: 'resources/cheat-sheets/golang-cheatsheet.md',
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

    // สร้าง modal
    const modal = document.createElement('div');
    modal.className = 'resource-modal';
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

    // สร้างเนื้อหา modal
    modal.innerHTML = `
        <div class="resource-modal-content" style="
            background: #2D2F45;
            border: 2px solid #3A3D5C;
            border-radius: 20px;
            width: 90%;
            max-width: 800px;
            max-height: 80vh;
            display: flex;
            flex-direction: column;
            transform: scale(0.8);
            transition: transform 0.3s ease;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        ">
            <div class="resource-modal-header" style="
                background: linear-gradient(135deg, #4A90E2, #7B68EE);
                color: white;
                padding: 20px 30px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            ">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 2em;">${resource.icon}</div>
                    <h2 style="margin: 0; font-size: 1.5em;">${resource.title}</h2>
                </div>
                <button class="close-modal-btn" style="
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    color: white;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    cursor: pointer;
                    font-size: 1.2em;
                    transition: background 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                " onmouseover="this.style.background='rgba(255,255,255,0.3)'" 
                   onmouseout="this.style.background='rgba(255,255,255,0.2)'">
                    ×
                </button>
            </div>
            <div class="resource-modal-body" style="
                flex: 1;
                padding: 30px;
                overflow-y: auto;
                background: #1E1E2F;
            ">
                <div class="resource-description" style="
                    margin-bottom: 25px;
                    padding-bottom: 20px;
                    border-bottom: 1px solid #3A3D5C;
                ">
                    <p style="
                        font-size: 1.1em;
                        color: #DADADA;
                        margin-bottom: 15px;
                    ">${resource.description}</p>
                    
                    <div style="
                        display: flex;
                        gap: 15px;
                        flex-wrap: wrap;
                    ">
                        ${resource.stats.map(stat => `
                            <div style="
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                background: rgba(127, 219, 202, 0.15);
                                padding: 8px 15px;
                                border-radius: 20px;
                                color: #7FDBCA;
                                border: 1px solid #7FDBCA;
                                font-weight: 500;
                                font-size: 0.9em;
                            ">
                                <i class="${stat.icon}"></i>
                                <span>${stat.text}</span>
                            </div>
                        `).join('')}
                        
                        <div style="
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            background: #B19CD9;
                            padding: 8px 15px;
                            border-radius: 20px;
                            color: white;
                            font-weight: 500;
                            font-size: 0.9em;
                        ">
                            ${resource.badge}
                        </div>
                    </div>
                </div>
                
                <div class="resource-examples" style="margin-bottom: 30px;">
                    <h3 style="
                        font-size: 1.2em;
                        color: #DADADA;
                        margin-bottom: 15px;
                    ">ตัวอย่างที่ใช้บ่อย</h3>
                    
                    <div style="
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                        gap: 15px;
                    ">
                        ${resource.examples.map(example => `
                            <div style="
                                background: #2D2F45;
                                border-radius: 10px;
                                padding: 15px;
                                border: 1px solid #3A3D5C;
                            ">
                                ${example.code ? `
                                    <code style="
                                        display: block;
                                        background: #161625;
                                        padding: 10px;
                                        border-radius: 5px;
                                        margin-bottom: 10px;
                                        font-family: monospace;
                                        color: #7FDBCA;
                                        border: 1px solid #3A3D5C;
                                    ">${example.code}</code>
                                    <p style="
                                        margin: 0;
                                        color: #B8B8B8;
                                        font-size: 0.9em;
                                    ">${example.description}</p>
                                ` : `
                                    <div style="
                                        display: flex;
                                        justify-content: space-between;
                                        margin-bottom: 5px;
                                    ">
                                        <strong style="color: #DADADA;">${example.term}</strong>
                                        <span style="color: #B8B8B8;">${example.definition}</span>
                                    </div>
                                `}
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="resource-actions" style="
                    display: flex;
                    justify-content: center;
                    gap: 20px;
                ">
                    <button onclick="window.open('${resource.url}', '_blank')" style="
                        background: linear-gradient(135deg, #7FDBCA, #B19CD9);
                        color: #1E1E2F;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 25px;
                        cursor: pointer;
                        font-weight: 600;
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        transition: all 0.3s ease;
                        box-shadow: 0 0 15px rgba(127, 219, 202, 0.3);
                    " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 0 20px rgba(177, 156, 217, 0.4)'" 
                       onmouseout="this.style.transform=''; this.style.boxShadow='0 0 15px rgba(127, 219, 202, 0.3)'"
                        <i class="fas fa-external-link-alt"></i>
                        ดูเนื้อหาทั้งหมด
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Animation
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.querySelector('.resource-modal-content').style.transform = 'scale(1)';
    }, 10);

    // Event listeners
    modal.querySelector('.close-modal-btn').addEventListener('click', () => {
        modal.style.opacity = '0';
        modal.querySelector('.resource-modal-content').style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    });

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.querySelector('.close-modal-btn').click();
        }
    });

    // Close on Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            modal.querySelector('.close-modal-btn').click();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// เพิ่ม CSS สำหรับ resource cards
document.addEventListener('DOMContentLoaded', function () {
    const style = document.createElement('style');
    style.textContent = `
        .resource-card.modern {
            background: #2D2F45;
            backdrop-filter: blur(10px);
            border-radius: 20px;
            border: 2px solid #3A3D5C;
            overflow: hidden;
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
            display: flex;
            flex-direction: column;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        
        .resource-card.modern:hover {
            transform: translateY(-5px);
            box-shadow: 0 0 20px rgba(127, 219, 202, 0.3);
            border-color: #7FDBCA;
        }
        
        .resource-header {
            padding: 20px;
            background: linear-gradient(135deg, #7FDBCA, #B19CD9);
            color: #1E1E2F;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .resource-icon {
            font-size: 2em;
        }
        
        .resource-badge {
            background: rgba(30, 30, 47, 0.3);
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.8em;
            font-weight: 500;
            color: #1E1E2F;
        }
        
        .resource-badge.js {
            background: #7FDBCA;
            color: #1E1E2F;
        }
        
        .resource-badge.python {
            background: #B19CD9;
            color: white;
        }
        
        .resource-badge.golang {
            background: #7FDBCA;
            color: #1E1E2F;
        }
        
        .resource-content {
            padding: 20px;
            flex: 1;
            display: flex;
            flex-direction: column;
        }
        
        .resource-content h5 {
            font-size: 1.2em;
            margin-bottom: 10px;
            color: #DADADA;
        }
        
        .resource-content p {
            color: #B8B8B8;
            margin-bottom: 15px;
            flex: 1;
        }
        
        .resource-stats {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
        }
        
        .resource-stats span {
            display: flex;
            align-items: center;
            gap: 5px;
            background: rgba(127, 219, 202, 0.15);
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 0.8em;
            color: #7FDBCA;
            border: 1px solid #7FDBCA;
        }
    `;
    document.head.appendChild(style);
});

// Export functions
window.openResourceSimple = openResourceSimple;