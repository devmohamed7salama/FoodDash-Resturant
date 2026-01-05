const themeBtn = document.querySelector('#themmode');
const themeBtnMobile = document.querySelector('#themmode-mobile');
const navImg = document.querySelector('.nav-img');
const footerImg = document.querySelector('.footer-img');

function updateTheme(isDark) {
    navImg.src = isDark
        ? 'img/Frame 18.png'
        : 'img/Frame 19.png';
    footerImg.src = isDark
        ? 'img/Frame 18.png'
        : 'img/Frame 19.png';

    const themeIcon = themeBtn ? themeBtn.querySelector('.theme-icon') : null;
    const themeIconMobile = themeBtnMobile ? themeBtnMobile.querySelector('.theme-icon') : null;

    if (themeIcon) {
        themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
    if (themeIconMobile) {
        themeIconMobile.textContent = isDark ? '☀️' : '🌙';
    }
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark');
        updateTheme(isDark);
    });
}

if (themeBtnMobile) {
    themeBtnMobile.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark');
        updateTheme(isDark);
    });
}


// Scroll to Top Button
document.addEventListener('DOMContentLoaded', function () {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (!scrollToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top when button is clicked
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});