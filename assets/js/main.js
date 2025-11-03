/*===== MENU SHOW Y HIDDEN =====*/
const navMenu = document.getElementById('nav-menu'),
    toggleMenu = document.getElementById('nav-toggle'),
    closeMenu = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
toggleMenu.addEventListener('click', () => {
    navMenu.classList.add('show')
})


/*===== MENU HIDDEN =====*/
if (closeMenu) {
    closeMenu.addEventListener('click', () => {
        navMenu.classList.remove('show')
    })
}

/*===== REMOVE MENU MOBILE Y ACTIVAR LINK =====*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    // quitar active de todos
    navLink.forEach(n => n.classList.remove('active'))
    // agregar active al link clickeado
    this.classList.add('active')
    // cerrar el menú en mobile
    navMenu.classList.remove('show')
    
}

// aquí está lo que faltaba 👇
navLink.forEach(n => n.addEventListener('click', linkAction))
