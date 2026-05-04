document.addEventListener('DOMContentLoaded', () => {
    const windowLeft = document.querySelector('.window.window-left');
    const btnMinimize = document.getElementById('btn-minimize');
    const btnMaximize = document.getElementById('btn-maximize');
    const btnClose = document.getElementById('btn-close');

    let isFullScreen = false;

    // Кнопка СВЕРНУТЬ
    if (btnMinimize) {
        btnMinimize.addEventListener('click', () => {
            console.log('Свернуть окно');
            windowLeft.style.display = 'none';
            // Здесь можно добавить логику показа иконки в панели задач
        });
    }

    // Кнопка ВО ВЕСЬ ЭКРАН
    if (btnMaximize) {
        btnMaximize.addEventListener('click', () => {
            console.log('На весь экран');
            if (!isFullScreen) {
                windowLeft.classList.add('fullscreen');
                isFullScreen = true;
            } else {
                windowLeft.classList.remove('fullscreen');
                isFullScreen = false;
            }
        });
    }

    // Кнопка ЗАКРЫТЬ
    if (btnClose) {
        btnClose.addEventListener('click', () => {
            console.log('Закрыть окно');
            windowLeft.style.display = 'none';
        });
    }

    // Обновление SVG при изменении размера окна
    function updateSVG() {
        const svg = windowLeft.querySelector('.controls-overlay');
        const img = windowLeft.querySelector('.window-photo');
        
        if (svg && img) {
            const rect = img.getBoundingClientRect();
            const containerRect = windowLeft.getBoundingClientRect();
            
            // Масштабируем SVG координаты относительно изображения
            const scaleX = rect.width / 587;
            const scaleY = rect.height / 854;
            
            svg.style.transform = `scale(${scaleX}, ${scaleY})`;
            svg.style.transformOrigin = 'top left';
            svg.style.left = (rect.left - containerRect.left) + 'px';
            svg.style.top = (rect.top - containerRect.top) + 'px';
            svg.style.width = rect.width + 'px';
            svg.style.height = rect.height + 'px';
        }
    }

    window.addEventListener('resize', updateSVG);
    
    // Наблюдатель за изменениями класса fullscreen
    const observer = new MutationObserver(updateSVG);
    observer.observe(windowLeft, { attributes: true, attributeFilter: ['class'] });

    // Вызываем один раз при загрузке
    updateSVG();
});