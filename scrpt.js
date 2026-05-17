/* =========================================================
   MENU MOBILE
========================================================= */

const menuMobile = document.querySelector('.menu-mobile');

const navbar = document.querySelector('.navbar');

menuMobile.addEventListener('click', () => {

  navbar.classList.toggle('active');

});

/* =========================================================
   HEADER EFFECT
========================================================= */

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {

  if(window.scrollY > 50){

    header.style.background = 'rgba(0,0,0,0.75)';

  }else{

    header.style.background = 'rgba(0,0,0,0.4)';

  }

});

/* =========================================================
   SCROLL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(

  '.card, .sobre-card, .cta-box'

);

function revealOnScroll(){

  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(element => {

    const elementTop =
    element.getBoundingClientRect().top;

    if(elementTop < triggerBottom){

      element.style.opacity = '1';

      element.style.transform = 'translateY(0)';

    }

  });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();

/* =========================================================
   PARTICLES EFFECT
========================================================= */

for(let i = 0; i < 15; i++){

  const particle = document.createElement('span');

  particle.classList.add('particle');

  particle.style.left =
  Math.random() * 100 + 'vw';

  particle.style.animationDuration =
  (Math.random() * 10 + 8) + 's';

  particle.style.opacity =
  Math.random();

  document.body.appendChild(particle);

}