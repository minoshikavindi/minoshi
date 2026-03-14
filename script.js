const dataTyped = [
  'BSc in Information Systems Undergraduate',
  'AI Enthusiast',
  'Future Quantum Researcher',
  'Web Developer',
  'Problem Solver',
];

const typingElement = document.getElementById('typing-text');
let currentWord = 0;
let charIndex = 0;
let typingSpeed = 80;
let deleting = false;

function typeEffect() {
  const word = dataTyped[currentWord];
  if(!deleting) {
    typingElement.textContent = word.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1400);
      return;
    }
  } else {
    typingElement.textContent = word.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      currentWord = (currentWord + 1) % dataTyped.length;
    }
  }
  setTimeout(typeEffect, deleting ? typingSpeed / 1.6 : typingSpeed);
}

typeEffect();

// Smooth nav active link
const navLinks = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section');

function setActiveLink() {
  const scrollPos = window.scrollY + window.innerHeight / 3;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach((a) => { a.classList.remove('active'); });
      const link = document.querySelector(`.nav-item[href*="${id}"]`);
      if (link) link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink);
setActiveLink();

// Navbar mobile toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('show')) navMenu.classList.remove('show');
  });
});

// Scroll fade in for invisible sections
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section').forEach(section => {
  section.classList.add('invisible');
  observer.observe(section);
});

// Animate skill bar fill on scroll
const skillCards = document.querySelectorAll('.skill-card');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.skill-fill');
      const value = entry.target.getAttribute('data-skill') || 70;
      bar.style.width = `${value}%`;
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillCards.forEach(card => skillObserver.observe(card));
