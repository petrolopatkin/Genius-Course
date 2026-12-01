const mobileMenu = document.querySelector('.mobile-menu')
const buttonOpen = document.querySelector('.menu-button-open')
const buttonClose = document.querySelector('.menu-button-close')

const toggleMenu = () => mobileMenu.classList.toggle('is-open')

buttonOpen.addEventListener('click', toggleMenu)
buttonClose.addEventListener('click', toggleMenu)