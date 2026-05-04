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
                windowLeft.style.width = '100%';
                windowLeft.style.maxWidth = '100%';
                isFullScreen = true;
            } else {
                windowLeft.style.width = '';
                windowLeft.style.maxWidth = '';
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
});