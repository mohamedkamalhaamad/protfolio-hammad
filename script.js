const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const profileImage = document.getElementById('profileImage');

// عندما يمر الماوس على العنوان
title.addEventListener('mouseenter', () => {
    title.style.color = '#00bfff'; // تغير اللون إلى أزرق فاتح
});

title.addEventListener('mouseleave', () => {
    title.style.color = 'white'; // إعادة اللون الأبيض
});

// عند المرور على صورة البروفايل
profileImage.addEventListener('mouseenter', () => {
    profileImage.style.transform = 'scale(1.1) rotate(5deg)';
    profileImage.style.filter = 'grayscale(0%) brightness(1.2)';
});

profileImage.addEventListener('mouseleave', () => {
    profileImage.style.transform = 'scale(1) rotate(0deg)';
    profileImage.style.filter = 'grayscale(50%) brightness(1)';
});