const pets = [
    {
      "name": "Jennifer",
      "img": "../../assets/img/pets-jennifer.png",
      "type": "Dog",
      "breed": "Labrador",
      "description": "Jennifer is a sweet 2 months old Labrador that is patiently waiting to find a new forever home. This girl really enjoys being able to go outside to run and play, but won't hesitate to play up a storm in the house if she has all of her favorite toys.",
      "age": "2 months",
      "inoculations": ["none"],
      "diseases": ["none"],
      "parasites": ["none"]
    },
    {
      "name": "Sophia",
      "img": "../../assets/img/pets-sophia.png",
      "type": "Dog",
      "breed": "Shih tzu",
      "description": "Sophia here and I'm looking for my forever home to live out the best years of my life. I am full of energy. Everyday I'm learning new things, like how to walk on a leash, go potty outside, bark and play with toys and I still need some practice.",
      "age": "1 month",
      "inoculations": ["parvovirus"],
      "diseases": ["none"],
      "parasites": ["none"]
    },
    {
      "name": "Woody",
      "img": "../../assets/img/pets-woody.png",
      "type": "Dog",
      "breed": "Golden Retriever",
      "description": "Woody is a handsome 3 1/2 year old boy. Woody does know basic commands and is a smart pup. Since he is on the stronger side, he will learn a lot from your training. Woody will be happier when he finds a new family that can spend a lot of time with him.",
      "age": "3 years 6 months",
      "inoculations": ["adenovirus", "distemper"],
      "diseases": ["right back leg mobility reduced"],
      "parasites": ["none"]
    },
    {
      "name": "Scarlett",
      "img": "../../assets/img/pets-scarlet.png",
      "type": "Dog",
      "breed": "Jack Russell Terrier",
      "description": "Scarlett is a happy, playful girl who will make you laugh and smile. She forms a bond quickly and will make a loyal companion and a wonderful family dog or a good companion for a single individual too since she likes to hang out and be with her human.",
      "age": "3 months",
      "inoculations": ["parainfluenza"],
      "diseases": ["none"],
      "parasites": ["none"]
    },
    {
      "name": "Katrine",
      "img": "../../assets/img/pets-katrine.png",
      "type": "Cat",
      "breed": "British Shorthair",
      "description": "Katrine is a beautiful girl. She is as soft as the finest velvet with a thick lush fur. Will love you until the last breath she takes as long as you are the one. She is picky about her affection. She loves cuddles and to stretch into your hands for a deeper relaxations.",
      "age": "6 months",
      "inoculations": ["panleukopenia"],
      "diseases": ["none"],
      "parasites": ["none"]
    },
    {
      "name": "Timmy",
      "img": "../../assets/img/pets-timmy.png",
      "type": "Cat",
      "breed": "British Shorthair",
      "description": "Timmy is an adorable grey british shorthair male. He loves to play and snuggle. He is neutered and up to date on age appropriate vaccinations. He can be chatty and enjoys being held. Timmy has a lot to say and wants a person to share his thoughts with.",
      "age": "2 years 3 months",
      "inoculations": ["calicivirus", "viral rhinotracheitis"],
      "diseases": ["kidney stones"],
      "parasites": ["none"]
    },
    {
      "name": "Freddie",
      "img": "../../assets/img/pets-freddie.png",
      "type": "Cat",
      "breed": "British Shorthair",
      "description": "Freddie is a little shy at first, but very sweet when he warms up. He likes playing with shoe strings and bottle caps. He is quick to learn the rhythms of his human’s daily life. Freddie has bounced around a lot in his life, and is looking to find his forever home.",
      "age": "2 months",
      "inoculations": ["rabies"],
      "diseases": ["none"],
      "parasites": ["none"]
    },
    {
      "name": "Charly",
      "img": "../../assets/img/pets-charly.png",
      "type": "Dog",
      "breed": "Jack Russell Terrier",
      "description": "This cute boy, Charly, is three years old and he likes adults and kids. He isn’t fond of many other dogs, so he might do best in a single dog home. Charly has lots of energy, and loves to run and play. We think a fenced yard would make him very happy.",
      "age": "8 years",
      "inoculations": ["bordetella bronchiseptica", "leptospirosis"],
      "diseases": ["deafness", "blindness"],
      "parasites": ["lice", "fleas"]
    }
  ];
  const card = document.querySelectorAll('.card');
  const popup = document.getElementById('popup');
  function noflow () {
      document.body.style.overflow = "hidden";
    }
  function haveflow () {
      document.body.style.overflow = "auto";
    }
  function changeHTML(event) {
    if(event.target.id == 'card Scarlet' || event.target.id == 'img Scarlet' || event.target.id == 'text Scarlet' || event.target.id == 'button Scarlet' || event.target.id == 'button-text Scarlet'){
      document.querySelector('.popup-h3').innerHTML = pets[3].name;
      document.querySelector('.popup-h4').innerHTML = pets[3].type + ' - ' + pets[3].breed;
      document.querySelector('.popup-t').innerHTML = pets[3].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[3].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[3].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[3].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[3].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[3].img);
    }
    else if(event.target.id == 'card Katrine' || event.target.id == 'img Katrine' || event.target.id == 'text Katrine' || event.target.id == 'button Katrine' || event.target.id == 'button-text Katrine'){
      document.querySelector('.popup-h3').innerHTML = pets[4].name;
      document.querySelector('.popup-h4').innerHTML = pets[4].type + ' - ' + pets[4].breed;
      document.querySelector('.popup-t').innerHTML = pets[4].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[4].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[4].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[4].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[4].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[4].img);
    }
    else if(event.target.id == 'card Jennifer' || event.target.id == 'img Jennifer' || event.target.id == 'text Jennifer' || event.target.id == 'button Jennifer' || event.target.id == 'button-text Jennifer'){
      document.querySelector('.popup-h3').innerHTML = pets[0].name;
      document.querySelector('.popup-h4').innerHTML = pets[0].type + ' - ' + pets[0].breed;
      document.querySelector('.popup-t').innerHTML = pets[0].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[0].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[0].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[0].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[0].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[0].img);
    }
    else if(event.target.id == 'card Woody' || event.target.id == 'img Woody' || event.target.id == 'text Woody' || event.target.id == 'button Woody' || event.target.id == 'button-text Woody'){
      document.querySelector('.popup-h3').innerHTML = pets[2].name;
      document.querySelector('.popup-h4').innerHTML = pets[2].type + ' - ' + pets[2].breed;
      document.querySelector('.popup-t').innerHTML = pets[2].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[2].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[2].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[2].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[2].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[2].img);
    }
    else if(event.target.id == 'card Sophia' || event.target.id == 'img Sophia' || event.target.id == 'text Sophia' || event.target.id == 'button Sophia' || event.target.id == 'button-text Sophia'){
      document.querySelector('.popup-h3').innerHTML = pets[1].name;
      document.querySelector('.popup-h4').innerHTML = pets[1].type + ' - ' + pets[1].breed;
      document.querySelector('.popup-t').innerHTML = pets[1].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[1].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[1].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[1].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[1].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[1].img);
    }
    else if(event.target.id == 'card Timmy' || event.target.id == 'img Timmy' || event.target.id == 'text Timmy' || event.target.id == 'button Timmy' || event.target.id == 'button-text Timmy'){
      document.querySelector('.popup-h3').innerHTML = pets[5].name;
      document.querySelector('.popup-h4').innerHTML = pets[5].type + ' - ' + pets[5].breed;
      document.querySelector('.popup-t').innerHTML = pets[5].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[5].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[5].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[5].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[5].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[5].img);
    }
    else if(event.target.id == 'card Charly' || event.target.id == 'img Charly' || event.target.id == 'text Charly' || event.target.id == 'button Charly' || event.target.id == 'button-text Charly'){
      document.querySelector('.popup-h3').innerHTML = pets[7].name;
      document.querySelector('.popup-h4').innerHTML = pets[7].type + ' - ' + pets[7].breed;
      document.querySelector('.popup-t').innerHTML = pets[7].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[7].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[7].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[7].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[7].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[7].img);
    }
    else if(event.target.id == 'card Freddie' || event.target.id == 'img Freddie' || event.target.id == 'text Freddie' || event.target.id == 'button Freddie' || event.target.id == 'button-text Freddie'){
      document.querySelector('.popup-h3').innerHTML = pets[6].name;
      document.querySelector('.popup-h4').innerHTML = pets[6].type + ' - ' + pets[6].breed;
      document.querySelector('.popup-t').innerHTML = pets[6].description;
      document.querySelector('.popup-li-h5-white1').innerHTML = pets[6].age;
      document.querySelector('.popup-li-h5-white2').innerHTML = pets[6].inoculations;
      document.querySelector('.popup-li-h5-white3').innerHTML = pets[6].diseases;
      document.querySelector('.popup-li-h5-white4').innerHTML = pets[6].parasites;
      document.querySelector('.popup-img').setAttribute('src', pets[6].img);
    }
  }
  for (var i = 0 ; i < card.length; i++) {
      card[i].addEventListener('click' , (event) => {
          changeHTML(event);
          popup.classList.toggle('hidden');
          noflow();
      }); 
   }
  
  popup.addEventListener('click' , (event) => {
        if (event.target.classList.contains('popup') || event.target.classList.contains('popup-content') || event.target.classList.contains('exit')){
          popup.classList.toggle('hidden');
          console.log(event)
          haveflow();
        }
    });