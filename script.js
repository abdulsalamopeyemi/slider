const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const btnleft = document.querySelector(".btn-left");
const btnRIght = document.querySelector(".btn-right");
const dotsContainer = document.querySelector(".dots");

let curSlide = 0;
let maxSlide = slides.length;

// slider.style.overflow = 'visible'

const createDots = function () {
  slides.forEach((_, index) => [
    dotsContainer.insertAdjacentHTML(
      "beforeend",
      `<button class="dots__dot" data-slide='${index}'></button>`,
    ),
  ]);
};

const activeDot = function (slide) {
  document
    .querySelectorAll(".dots__dot")
    .forEach((s) => s.classList.remove("dots__dot--active"));

  document
    .querySelector(`.dots__dot[data-slide="${slide}"]`)
    .classList.add("dots__dot--active");
};
const gotoSlide = function (slide) {
  slides.forEach((s, i) => {
    s.style.transform = `translateX(${100 * (i - slide)}%)`;
  });
};

gotoSlide(0);

const nextSlide = function () {
  if (curSlide === maxSlide - 1) {
    curSlide = 0;
  } else {
    curSlide++;
  }
  gotoSlide(curSlide);
  activeDot(curSlide)
};

const prevSlide = function () {
  if (curSlide === 0) {
    curSlide = maxSlide - 1;
  } else {
    --curSlide;
  }
  gotoSlide(curSlide);
  activeDot(curSlide)
};


const init = function() {
  createDots();
  activeDot(0);
  gotoSlide(0)
}

dotsContainer.addEventListener('click', function(e) {
  if(e.target.classList.contains('dots__dot')) {
    const {slide} = e.target.dataset;
    gotoSlide(slide);
    activeDot(slide)
  }
})

init()
btnRIght.addEventListener("click", nextSlide);
btnleft.addEventListener("click", prevSlide);

document.addEventListener('keydown', (e)=> {
  if(e.key === 'ArrowRight') {
    nextSlide()
  }
  e.key === 'ArrowLeft' && prevSlide()
})
