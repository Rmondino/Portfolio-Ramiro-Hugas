/*===== MENU SHOW Y HIDDEN =====*/
const navMenu = document.getElementById('nav-menu'),
    toggleMenu = document.getElementById('nav-toggle'),
    closeMenu = document.getElementById('nav-close');

const navOverlay = document.querySelector('.nav-overlay');

/*===== MENU SHOW =====*/
toggleMenu.addEventListener('click', () => {
    navMenu.classList.add('show');
    navOverlay.classList.add('active');
});

/*===== MENU HIDDEN =====*/
if (closeMenu) {
    closeMenu.addEventListener('click', () => {
        navMenu.classList.remove('show');
        navOverlay.classList.remove('active');
    });
}

/*===== REMOVE MENU MOBILE Y ACTIVAR LINK =====*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction() {
    navLink.forEach(n => n.classList.remove('active'));
    this.classList.add('active');
    
    navMenu.classList.remove('show');
    navOverlay.classList.remove('active'); // 🔥 cerrar blur también
}

navLink.forEach(n => n.addEventListener('click', linkAction));

/*===== CERRAR MENU CLICKEANDO EL BORROSO =====*/
navOverlay.addEventListener('click', () => {
    navMenu.classList.remove('show');
    navOverlay.classList.remove('active');
});
