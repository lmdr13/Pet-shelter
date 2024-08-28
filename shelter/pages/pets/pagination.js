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
function changeHTML(currPage) {
    if (currPage == 1) {
        document.getElementById('double-left_btn').classList = 'button-paginator-disabled';
        document.getElementById('left_btn').classList = 'button-paginator-disabled';
        document.getElementById('left_btn_img').setAttribute('src', '../../assets/img/left_inactive.svg');
        document.getElementById('double-left_btn_img').setAttribute('src', '../../assets/img/dleft_inactive.svg');
    }
    else {
        document.getElementById('double-left_btn').classList = 'button-paginator';
        document.getElementById('left_btn').classList = 'button-paginator';
        document.getElementById('left_btn_img').setAttribute('src', '../../assets/img/left.svg');
        document.getElementById('double-left_btn_img').setAttribute('src', '../../assets/img/dleft.svg');
    }
    if (currPage == maxPages) {
        document.getElementById('double_right_btn').classList = 'button-paginator-disabled';
        document.getElementById('right_btn').classList = 'button-paginator-disabled';
        document.getElementById('right_btn_img').setAttribute('src', '../../assets/img/right_inactive.svg');
        document.getElementById('double_right_btn_img').setAttribute('src', '../../assets/img/dright_inactive.svg');
    }
    else {
        document.getElementById('double_right_btn').classList = 'button-paginator';
        document.getElementById('right_btn').classList = 'button-paginator';
        document.getElementById('right_btn_img').setAttribute('src', '../../assets/img/right.svg');
        document.getElementById('double_right_btn_img').setAttribute('src', '../../assets/img/dright.svg');
    }
    // console.log(cards[0].style.order)
    for (let i = 0; i < 8; i++){
        cards[i].style.display = 'none';
        for (let j = 0; j < maxItems(); j++){
            if (cards[i].className == 'card' + ' ' + map.get(order[currPage-1][j])) {
                console.log(cards[i]);
                cards[i].style.order = j;
                cards[i].style.display = 'flex';          
            }
        }
    }
    number.textContent = currPage;
    
}
function maxItems() {
    const body_width = parseInt(
      window.getComputedStyle(document.body).width.slice(0, -2)
    );    
    if (body_width <= 687) return 3;
    if (body_width <= 1230) return 6;
    return 8;
  }

function shuffle(array) {
    let currentIndex = array.length;
    while (currentIndex != 0) {
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
    return array;
  }


function unite(arr, max) {
    let mp = 48/max;
    let arr1 =  new Array;
    let index = 0;
    for (let i = 0; i < arr.length; i++){
        for (let j = 0; j < arr[i].length; j++){
            arr1[index] = arr[i][j];
            index++;
        }
    }    
    return arr1;
}


function changeArray (arr, max) {
    let maxPages = 48/max;
    let arr1 = [];
    let count = 0;
    for (let i = 0; i < maxPages; i++){        
        arr1[i] = [];        
        for (let j = 0; j < max; j++){
            arr1[i][j] = arr[count];
            count++;
        }
    }
    return arr1;
}
const minmax = (num, min, max) => Math.min(Math.max(num, min), max);
const number = document.querySelector('.number');
let currPage = 1;
const cards_parent = document.querySelector('.cards-container');
let order = [];
const cards = document.querySelectorAll('.card');
const right_btn = document.getElementById('right_btn');
let maxPages = 0;
let items = maxItems();


maxPages = 48/items;
for (let i = 0; i < 6; i++){
    for (let j = 0; j < 8; j ++){
            order.push(j);
    }
}

order = changeArray(order, 4);
for (let i = 1; i < 12; i++) {    
        shuffle(order[i]);
    }
order = changeArray(unite(order,items), items);
window.addEventListener('resize', () => 
    {
        const size = maxItems();
        
        if (size != items) {        
        items = size;
        console.log(unite(order, items));
        maxPages = 48/items;
        order = changeArray(unite(order,items),items);
        currPage = minmax(currPage, 1, maxPages);
        changeHTML(currPage);
        }
      }
);


document.addEventListener('click', (event) => {
    if(currPage!=maxPages && (event.target.id == 'right_btn_img' || event.target.id == 'right_btn')) {
        currPage++;
        changeHTML(currPage);       
    }
    else if (currPage!=1 && (event.target.id == 'left_btn_img' || event.target.id == 'left_btn')) {
        currPage--;
        changeHTML(currPage);     
    }
    else if (currPage!=1 && (event.target.id == 'double-left_btn_img' || event.target.id == 'double-left_btn')) {
        currPage = 1;
        changeHTML(currPage);     
    }
    else if (currPage!=maxPages && (event.target.id == 'double_right_btn_img' || event.target.id == 'double_right_btn')) {
        currPage = maxPages;
        changeHTML(currPage);     
    }
});