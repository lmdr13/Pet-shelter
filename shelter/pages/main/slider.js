let left_cards = [];
let mid_cards = [];
let right_cards = [];
const left_btn = document.getElementById('left_btn');
const rigth_btn = document.getElementById('right_btn');
const cards = document.querySelectorAll('.card');
function maxItems() {
    const body_width = parseInt(
      window.getComputedStyle(document.body).width.slice(0, -2)
    );    
    if (body_width <= 783) return 1;
    if (body_width <= 1134) return 2;
    return 3;
}
function rand(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] = Math.floor(Math.random() * 8);
    if (i > 0 && arr[i] == arr[i-1]) i--;
  }
  return arr;
}
let mas = document.querySelectorAll('.mas');
mas[0].className = 'cards_left';
mas[1].className = 'cards_mid';
mas[2].className = 'cards_right';
console.log(mas[0].children[0]);
// document.querySelectorAll('.cards_left').child
document.addEventListener('click', (event) => {
  if(event.target.id == 'left_btn' || event.target.id == 'left_btn_img') {
    const buttons = document.querySelectorAll('.arrow-button');
    buttons[0].disabled = true;
    buttons[1].disabled = true;
    document.querySelector('.cards_right').classList.toggle('transition_mid');    
    document.querySelector('.cards_mid').classList.toggle('transition_left');
    setTimeout(() => {
      buttons[0].disabled = false;
      buttons[1].disabled = false;
      mas[0].className = 'cards_left';
      mas[1].className = 'cards_mid';
      mas[2].className = 'cards_right';
    }, 1000)
  }
  else if(event.target.id == 'right_btn' || event.target.id == 'right_btn_img') {
    const buttons = document.querySelectorAll('.arrow-button');
    buttons[0].disabled = true;
    buttons[1].disabled = true;
    document.querySelector('.cards_left').classList.toggle('transition_mid');    
    document.querySelector('.cards_mid').classList.toggle('transition_right');
    setTimeout(() => {
      buttons[0].disabled = false;
      buttons[1].disabled = false;
      mas[0].className = 'cards_left';
      mas[1].className = 'cards_mid';
      mas[2].className = 'cards_right';
    }, 1000)
  }
})