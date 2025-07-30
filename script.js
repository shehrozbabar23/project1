function login(){
    alert("Member login clicked!");
    alert("Someone clicked the button")
};

const track1 = document.getElementById('carousel-track');
const prevBtn1 = document.querySelector('.prev-btn');
const nextBtn1 = document.querySelector('.next-btn');
const items1 = document.querySelectorAll('.carousel-item');
const visibleItems1 = 4;
let currentIndex1 = 0;

function updateCarousel1() {
  const itemWidth = items1[0].offsetWidth;
  const moveAmount = itemWidth * currentIndex1;
  track1.style.transform = `translateX(-${moveAmount}px)`;
}

nextBtn1.addEventListener('click', () => {
  if (currentIndex1 < items1.length - visibleItems1) {
    currentIndex1++;
    updateCarousel1();
  }
});

prevBtn1.addEventListener('click', () => {
  if (currentIndex1 > 0) {
    currentIndex1--;
    updateCarousel1();
  }
});

window.addEventListener('resize', updateCarousel1);
const track2 = document.getElementById('carousel-track');
const prevBtn2 = document.querySelector('.prev-btn');
const nextBtn2 = document.querySelector('.next-btn');
const dotsContainer2 = document.getElementById('carousel-dots');
const items2 = document.querySelectorAll('.carousel-item');

let currentIndex2 = 0;

function getVisibleItems2() {
  const width = window.innerWidth;
  if (width <= 768) return 1;
  if (width <= 1024) return 2;
  return 4;
}

function updateCarousel2() {
  const visibleItems = getVisibleItems2();
  const itemWidth = items2[0].offsetWidth + 20;
  const moveAmount = itemWidth * currentIndex2;
  track2.style.transform = `translateX(-${moveAmount}px)`;
  updateDots2();
}

function updateDots2() {
  const visibleItems = getVisibleItems2();
  const totalSlides = Math.ceil(items2.length / visibleItems);

  if (visibleItems !== 1) {
    dotsContainer2.innerHTML = '';
    return;
  }

  dotsContainer2.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('carousel-dot');
    if (i === currentIndex2) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentIndex2 = i;
      updateCarousel2();
    });
    dotsContainer2.appendChild(dot);
  }
}

function goNext2() {
  const visibleItems = getVisibleItems2();
  if (currentIndex2 < Math.ceil(items2.length / visibleItems) - 1) {
    currentIndex2++;
    updateCarousel2();
  }
}

function goPrev2() {
  if (currentIndex2 > 0) {
    currentIndex2--;
    updateCarousel2();
  }
}

nextBtn2.addEventListener('click', goNext2);
prevBtn2.addEventListener('click', goPrev2);

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goNext2();
  if (e.key === 'ArrowLeft') goPrev2();
});

window.addEventListener('resize', () => {
  currentIndex2 = 0;
  updateCarousel2();
});

window.addEventListener('load', () => {
  updateCarousel2();
});


  let currentIndex = 0;
  const tabWidth = 230; 
  const tabTrack = document.getElementById('tabTrack');
  const totalTabs = tabTrack.children.length;

  function moveTab(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex >= totalTabs) currentIndex = totalTabs - 1;
    tabTrack.style.transform = `translateX(-${currentIndex * tabWidth}px)`;
  }
