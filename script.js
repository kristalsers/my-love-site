// Клик для видео
document.querySelector('.video-player').addEventListener('click', function () {
    if (this.paused) {
        this.play();
    } else {
        this.pause();
    }
});

// Мобильный эффект: Клик на фото для увеличения и показа текста
document.querySelectorAll('.gallery-item:not(.video-item)').forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault(); // Предотвращаем другие действия
        this.classList.toggle('active'); // Toggle увеличения и текста
    });
});

// Автоматически убираем active через 3 секунды (чтобы не мешало)
document.querySelectorAll('.gallery-item').forEach(item => {
    const handleRemoveActive = () => item.classList.remove('active');
    item.addEventListener('click', handleRemoveActive);
    setTimeout(handleRemoveActive, 3000); // Убираем через 3 сек
});