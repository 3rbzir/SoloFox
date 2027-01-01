const menuIcon = document.querySelector('.header__menu');
const menu = document.querySelector('.menu');
const menuIconLines = menuIcon.querySelectorAll('.menu-icon-lines');

function changeMenuPosition() {
    if (!menu.classList.contains('menu-show')) {
        menuIconLines.forEach(line => {
            line.classList.remove("menu-icon-lines-ac");
            line.classList.add("menu-icon-lines-ao");
        })
    } else {
        menuIconLines.forEach(line => {
            line.classList.remove("menu-icon-lines-ao");
            line.classList.add("menu-icon-lines-ac");
        })
    }

    menu.classList.toggle('menu-show');
}

function menuItemsListener() {
    const menuItems = menu.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetElement = document.getElementById(item.dataset.link);
            changeMenuPosition();
            targetElement.scrollIntoView();
        })
    })
}

export function initMenu() {
    menuIcon.addEventListener('click', () => {
        changeMenuPosition();
    })
    menuItemsListener();
}