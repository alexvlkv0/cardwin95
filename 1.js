// Управление окнами
function closeWindow(windowId) {
    const windowEl = document.getElementById(windowId);
    windowEl.style.display = 'none';
}

function minimizeWindow(windowId) {
    const windowEl = document.getElementById(windowId);
    windowEl.classList.add('minimized');
    createTaskbarIcon(windowId);
}

function maximizeWindow(windowId) {
    const windowEl = document.getElementById(windowId);
    windowEl.classList.toggle('maximized');
}

function restoreWindow(windowId) {
    const windowEl = document.getElementById(windowId);
    windowEl.classList.remove('minimized');
    windowEl.style.display = 'flex';
    
    // Удаляем иконку из taskbar
    const icon = document.getElementById('icon-' + windowId);
    if (icon) {
        icon.remove();
    }
}

function createTaskbarIcon(windowId) {
    const taskbarIcons = document.getElementById('taskbar-icons');
    const existingIcon = document.getElementById('icon-' + windowId);
    
    if (existingIcon) return;
    
    const icon = document.createElement('div');
    icon.className = 'taskbar-icon';
    icon.id = 'icon-' + windowId;
    icon.textContent = windowId === 'window1' ? 'Paint' : 'About me';
    icon.onclick = function() {
        restoreWindow(windowId);
    };
    taskbarIcons.appendChild(icon);
}

// Перетаскивание окон
let activeWindow = null;
let offsetX = 0;
let offsetY = 0;

document.querySelectorAll('.window-titlebar').forEach(titlebar => {
    titlebar.addEventListener('mousedown', function(e) {
        if (e.target.classList.contains('win-btn')) return;
        
        activeWindow = this.parentElement;
        const rect = activeWindow.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        
        // Поднимаем окно наверх
        document.querySelectorAll('.window').forEach(w => w.style.zIndex = '1');
        activeWindow.style.zIndex = '10';
        
        activeWindow.style.position = 'absolute';
        activeWindow.style.left = rect.left + 'px';
        activeWindow.style.top = (rect.top - 32) + 'px'; // Учитываем taskbar
    });
});

document.addEventListener('mousemove', function(e) {
    if (!activeWindow) return;
    
    const x = e.clientX - offsetX;
    const y = e.clientY - offsetY;
    
    activeWindow.style.left = x + 'px';
    activeWindow.style.top = y + 'px';
});

document.addEventListener('mouseup', function() {
    activeWindow = null;
});

// Start Menu
const startMenu = document.querySelector('.start-menu');
let startMenuOpen = false;

startMenu.addEventListener('click', function(e) {
    e.stopPropagation();
    startMenuOpen = !startMenuOpen;
    
    const existingMenu = document.querySelector('.start-popup');
    if (existingMenu) {
        existingMenu.remove();
        startMenuOpen = false;
    } else if (startMenuOpen) {
        showStartMenu();
    }
});

function showStartMenu() {
    const menu = document.createElement('div');
    menu.className = 'start-popup';
    menu.innerHTML = `
        <div class="start-header">
            <img src="resources/start.png" alt="Windows 95" />
            <span>Windows 95</span>
        </div>
        <div class="start-items">
            <div class="start-item" onclick="restoreWindow('window1'); closeStartMenu();">
                <span>🎨</span> Paint
            </div>
            <div class="start-item" onclick="restoreWindow('window2'); closeStartMenu();">
                <span>👤</span> About me
            </div>
            <div class="start-divider"></div>
            <div class="start-item">
                <span>📁</span> Programs
            </div>
            <div class="start-item">
                <span>📄</span> Documents
            </div>
            <div class="start-item">
                <span>⚙️</span> Settings
            </div>
            <div class="start-item">
                <span>🔍</span> Find
            </div>
            <div class="start-item">
                <span>❓</span> Help
            </div>
            <div class="start-item">
                <span>▶️</span> Run...
            </div>
            <div class="start-divider"></div>
            <div class="start-item" onclick="shutdown()">
                <span>🔌</span> Shut Down...
            </div>
        </div>
    `;
    document.body.appendChild(menu);
    
    // Позиционируем меню
    const startBtn = document.querySelector('.start-menu');
    const startRect = startBtn.getBoundingClientRect();
    menu.style.left = '0px';
    menu.style.bottom = '32px';
}

function closeStartMenu() {
    const menu = document.querySelector('.start-popup');
    if (menu) {
        menu.remove();
        startMenuOpen = false;
    }
}

function shutdown() {
    if (confirm('Завершить работу Windows?')) {
        document.body.innerHTML = `
            <div style="
                background: #000080; 
                color: #fff; 
                height: 100vh; 
                display: flex; 
                align-items: center; 
                justify-content: center; 
                font-family: 'win95', Arial, sans-serif;
                flex-direction: column;
            ">
                <p style="font-size: 18px; margin-bottom: 20px;">Теперь можно выключить компьютер</p>
                <button onclick="location.reload()" style="
                    padding: 10px 20px;
                    background: #c0c0c0;
                    border: 2px solid;
                    border-color: #ffffff #808080 #808080 #ffffff;
                    cursor: pointer;
                    font-family: inherit;
                ">Перезагрузить</button>
            </div>
        `;
    }
}

// Закрытие Start menu при клике вне его
document.addEventListener('click', function(e) {
    if (startMenuOpen && !e.target.closest('.start-menu') && !e.target.closest('.start-popup')) {
        closeStartMenu();
    }
});

// Обработчики для кнопок на изображениях окон
document.querySelector('.minimize-btn').addEventListener('click', function(e) {
    e.stopPropagation();
    const windowEl = document.querySelector('.window-left');
    windowEl.style.display = 'none';
    createTaskbarIcon('window-left');
});

// Часы в taskbar (опционально)
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ru-RU', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    let clockEl = document.querySelector('.taskbar-clock');
    if (!clockEl) {
        clockEl = document.createElement('div');
        clockEl.className = 'taskbar-clock';
        clockEl.style.cssText = `
            position: fixed;
            right: 10px;
            top: 8px;
            background: #c0c0c0;
            padding: 3px 10px;
            border: 2px solid;
            border-color: #808080 #ffffff #ffffff #808080;
            font-size: 12px;
        `;
        document.querySelector('.taskbar').appendChild(clockEl);
    }
    clockEl.textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();