console.log(110);
const icon = document.getElementById('burger-menu-icon');
const background = document.getElementById('main-nav');
const menu = document.querySelector('.menu-header-list');

function noflow () {
    document.body.style.overflow = "hidden";
  }
function haveflow () {
    document.body.style.overflow = "visible";
  }

let isOpen = false;

document.addEventListener('click', (event) =>
{
    console.log(event);
    if (isOpen == false && (event.target.classList.contains('burger-menu-button-line') || event.target.classList.contains('burger-menu-button'))) {
        document.getElementById('burger-menu-icon1').classList.toggle('rotate-icon');
        icon.classList.toggle('rotate-icon');
        const lines = document.querySelectorAll('.burger-menu-button-line');
        for (let i = 0; i < lines.length; i++){
            lines[i].style.backgroundColor = '#F1CDB3';
        }
        menu.style.left = "calc(100% - 320px)";        
        background.classList.toggle('menu-hidden');
        noflow();
        isOpen = true; 
    }
    else if (isOpen == true && (event.target.classList.contains('menu-header-link') || event.target.classList.contains('header-item') || event.target.classList.contains('main-nav') || event.target.classList.contains('main-nav-icon') || event.target.classList.contains('burger-menu-button-line'))){
        haveflow();
        document.getElementById('burger-menu-icon1').classList.toggle('rotate-icon');
        icon.classList.toggle('rotate-icon');
        const lines = document.querySelectorAll('.burger-menu-button-line');
        for (let i = 0; i < lines.length; i++){
            lines[i].style.backgroundColor = '#F1CDB3';
        }
        menu.style.left = "calc(100% + 320px)";
        setTimeout(() => background.classList.toggle('menu-hidden'), 200);    
        isOpen = false;
    }
    
});