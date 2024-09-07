let map = new Map([
  [0, 'one' ],
  [1, 'two' ],
  [2, 'three'],
  [3, 'four'],
  [4, 'five'],
  [5, 'six' ],
  [6, 'seven'],
  [7, 'eight']
]);
let cards_left = [9,10,11];
let cards_mid = [12,13,14];
let cards_right = [15,16,17];
function maxItems() {
  const body_width = parseInt(
    window.getComputedStyle(document.body).width.slice(0, -2)
  );    
  if (body_width <= 783) return 1;
  if (body_width <= 1134) return 2;
  return 3;
}

window.addEventListener('resize', function(event)  {  
  for (let i = 0; i < 8; i++){
    mas[1].children[i].style.display = 'none';
    for (let j = 0; j < maxItems(); j++){      
      if (mas[1].children[i].classList.contains(map.get(cards_mid[j]))){
          mas[1].children[i].style.order = j;
          mas[1].children[i].style.display = 'flex';
      }
    }
  }
  for (let i = 0; i < 8; i++){
    mas[0].children[i].style.display = 'none';
    for (let j = 0; j < maxItems(); j++){      
      if (mas[0].children[i].classList.contains(map.get(cards_left[j]))){
          mas[0].children[i].style.order = j;
          mas[0].children[i].style.display = 'flex';
      }
    }
  }
  for (let i = 0; i < 8; i++){
    mas[2].children[i].style.display = 'none';
    for (let j = 0; j < maxItems(); j++){      
      if (mas[2].children[i].classList.contains(map.get(cards_right[j]))){
          mas[2].children[i].style.order = j;
          mas[2].children[i].style.display = 'flex';
      }
    }
  }
}
);
const left_btn = document.getElementById('left_btn');
const rigth_btn = document.getElementById('right_btn');
const cards = document.querySelectorAll('.card');
function changeHTMLsliderleft(arr){
  for (let i = 0; i < 8; i++){
    mas[2].children[i].style.display = 'none';
    for (let j = 0; j < maxItems(); j++){      
      if (mas[2].children[i].classList.contains(map.get(arr[j]))){
          mas[2].children[i].style.order = j;
          mas[2].children[i].style.display = 'flex';
      }
    }
  }
  return arr;
}
function changeHTMLsliderright(arr){
  for (let i = 0; i < 8; i++){
    mas[0].children[i].style.display = 'none';
    for (let j = 0; j < maxItems(); j++){      
      if (mas[0].children[i].classList.contains(map.get(arr[j]))){
          mas[0].children[i].style.order = j;
          mas[0].children[i].style.display = 'flex';
      }
    }
  }
  return arr;
}

function rand(arr) {
  let set = new Set();
  while(set.size<3){
    let ran = Math.floor(Math.random() * 8);
    set.add(ran);

  }
  return Array.from(set);
}
function randturn() {
  let allNumbers = [0,1,2,3,4,5,6,7];
  for (let i = 0; i < 3; i++){
    for (let j = allNumbers.length; j >=0 ; j--){
      if (cards_mid[i] == allNumbers[j]){
        allNumbers.splice(j,1);
        continue;
      }
    }
  }
  let set = new Set();
  while(set.size<3){
    let ran = Math.floor(Math.random() * allNumbers.length);
    set.add(allNumbers[ran]);

  }
  return Array.from(set);
}

// cards_left = rand(cards_left);
cards_mid = rand(cards_mid);
cards_left = randturn();
cards_right = randturn();
// cards_right = rand(cards_right);
// console.log(cards_left, cards_mid, cards_right);


let mas = document.querySelectorAll('.mas');
mas[0].className = 'cards_left';
mas[1].className = 'cards_mid';
mas[2].className = 'cards_right';
// document.querySelectorAll('.cards_left').child


for (let i = 0; i < 8; i++){
  mas[1].children[i].style.display = 'none';
  for (let j = 0; j < maxItems(); j++){      
    if (mas[1].children[i].classList.contains(map.get(cards_mid[j]))){
        mas[1].children[i].style.order = j;
        mas[1].children[i].style.display = 'flex';
    }
  }
}

document.addEventListener('click', (event) => {
  if(event.target.id == 'left_btn' || event.target.id == 'left_btn_img') {
    // cards_right = randturn();
    changeHTMLsliderleft(cards_right);
    
    const buttons = document.querySelectorAll('.arrow-button');
    buttons[0].disabled = true;
    buttons[1].disabled = true;
    document.querySelector('.cards_right').classList.toggle('transition_mid');    
    document.querySelector('.cards_mid').classList.toggle('transition_left');
    setTimeout(() => {
      cards_left = cards_mid;
      cards_mid = cards_right;
      cards_right = randturn();
      mas[0].innerHTML = mas[1].innerHTML;
      mas[1].innerHTML = mas[2].innerHTML;
      buttons[0].disabled = false;
      buttons[1].disabled = false;      
      mas[0].className = 'cards_left';
      mas[1].className = 'cards_mid';
      mas[2].className = 'cards_right';
    }, 1000)
  }
  else if(event.target.id == 'right_btn' || event.target.id == 'right_btn_img') {
    // cards_left = randturn();
    changeHTMLsliderright(cards_left);
    const buttons = document.querySelectorAll('.arrow-button');
    buttons[0].disabled = true;
    buttons[1].disabled = true;
    document.querySelector('.cards_left').classList.toggle('transition_mid');    
    document.querySelector('.cards_mid').classList.toggle('transition_right');
    setTimeout(() => {
      cards_right=cards_mid;
      cards_mid=cards_left;
      cards_left = randturn();
      mas[2].innerHTML = mas[1].innerHTML;
      mas[1].innerHTML = mas[0].innerHTML;
      buttons[0].disabled = false;
      buttons[1].disabled = false;
      mas[0].className = 'cards_left';
      mas[1].className = 'cards_mid';
      mas[2].className = 'cards_right';
    }, 1000)
  }
})