const icon = document.getElementById('burger-menu-icon');
const background = document.getElementById('main-nav');
const menu = document.querySelector('.menu-header-list');

function noflow () {
    document.body.style.overflow = "hidden";
  }
function haveflow () {
    document.body.style.overflow = "auto";
  }

let isOpen = false;

document.addEventListener('click', (event) =>
{
    console.log(event)
    if (isOpen == false && (event.target.classList.contains('burger-menu-button-line') || event.target.classList.contains('burger-menu-button'))) {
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
    else if (isOpen == true && (event.target.classList.contains('main-nav') || event.target.classList.contains('burger-menu-button') || event.target.classList.contains('burger-menu-button-line'))){
        icon.classList.toggle('rotate-icon');
        const lines = document.querySelectorAll('.burger-menu-button-line');
        for (let i = 0; i < lines.length; i++){
            lines[i].style.backgroundColor = '#000000';
        }
        menu.style.left = "calc(100% + 320px)";
        setTimeout(() => background.classList.toggle('menu-hidden'), 200);        
        haveflow();
        isOpen = false;
    }
});