const hamburgerMenu = document.querySelector('.hamburger-menu-container');
const headerContainer = document.querySelector('.header-container');
const closeIcon = document.querySelector('.close-icon');
const nav = document.querySelector('nav');


hamburgerMenu.addEventListener('click', (e) => {
    e.stopPropagation();
    headerContainer.classList.toggle('show-menu');
})

nav.addEventListener('click', (e) => {
    e.stopPropagation();
})


closeIcon.addEventListener('click', (e) => {
    headerContainer.classList.remove('show-menu');
})

window.addEventListener('click', (e) => {
    e.stopPropagation();
    headerContainer.classList.remove('show-menu');
})



