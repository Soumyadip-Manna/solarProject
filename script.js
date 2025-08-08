const input = document.getElementById('item-input');
const selectEle = document.getElementById('planets');
const itemForm = document.getElementById('item-form');
const massRequired = document.querySelector('.mass-required');
const planetRequired = document.querySelector('.planet-required');
let image = document.querySelector('img');
let description = document.querySelector('.description');
let planetTitle = document.querySelector('.planet-title');
let circle = document.querySelector('.circle');

const choosePlanetsImage = {
  mercury: {
    src: './images/mercury.png',
    weight: 3.7,
  },
  venus: {
    src: './images/venus.png',
    weight: 8.9,
  },
  earth: {
    src: './images/earth.png',
    weight: 9.8,
  },
  mars: {
    src: './images/mars.png',
    weight: 3.7,
  },
  jupiter: {
    src: './images/jupiter.png',
    weight: 23.1,
  },
  saturn: {
    src: './images/saturn.png',
    weight: 9,
  },
  uranus: {
    src: './images/uranus.png',
    weight: 8.7,
  },
  neptune: {
    src: './images/neptune.png',
    weight: 11,
  },
  pluto: {
    src: './images/pluto.png',
    weight: 0.7,
  },
  moon: {
    src: './images/moon.png',
    weight: 1.6,
  },
};

function displaysolarImages(inputVal, selectVal) {
  console.log(choosePlanetsImage[selectVal]);

  description.style.display = 'block';
  image.src = choosePlanetsImage[selectVal].src;
  circle.innerHTML =
    (choosePlanetsImage[selectVal].weight * inputVal).toFixed(2) + 'N';

  planetTitle.innerText = getPlanetTitle(selectVal);
}

//get Planet Title
function getPlanetTitle(selectVal) {
  const keys = Object.keys(choosePlanetsImage);
  let idx;
  if (keys.includes(selectVal)) {
    idx = keys.indexOf(selectVal);
  }
  let name = keys[idx];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

//clean up pages
function cleanThePages(val) {
  image.src = '';
  description.style.display = 'none';

  setTimeout(() => {
    val.classList.remove('visible');
  }, 2000);
}

function solarSystem(e) {
  e.preventDefault();
  const inputVal = parseFloat(input.value);
  const selectVal = selectEle.value;

  if (isNaN(inputVal) || !inputVal || inputVal <= 0) {
    massRequired.classList.add('visible');
    cleanThePages(massRequired);
  } else if (selectVal === 'none') {
    planetRequired.classList.add('visible');
    cleanThePages(planetRequired);
  } else {
    displaysolarImages(inputVal, selectVal);
  }
}

//Event Listner
itemForm.addEventListener('submit', solarSystem);
