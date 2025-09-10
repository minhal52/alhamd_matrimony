const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const nav = document.querySelector('nav');

/* Open menu on hamburger click */
navToggle.addEventListener('click', () => {
  nav.classList.add('active');
});

/* Close menu on X click */
navClose.addEventListener('click', () => {
  nav.classList.remove('active');
});


// Scroll Reveal Animation
const srElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  srElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
