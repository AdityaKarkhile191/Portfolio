// 1. Dynamic Typewriter Effect
const phrases = [
  "Software Developer",
  "Full Stack Web Developer",
  "Scalable Backend APIs Handling ",
  "Responsive UI Dashboards."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById("typewriter");

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typewriterElement.textContent = currentPhrase.substring(0, charIndex);

  let speed = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 1800; // Pause when word complete
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// 2. Interactive Cyber-Grid & Tech Node Canvas Background
const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");

let nodes = [];
const maxDistance = 140; // Max distance to draw connecting grid lines
let mouse = { x: null, y: null, radius: 180 };

// Capture mouse movement for dynamic particle interaction
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", () => {
  resizeCanvas();
  initTechGrid();
});
resizeCanvas();

class TechNode {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.8;
    this.vy = (Math.random() - 0.5) * 0.8;
    this.radius = Math.random() * 2 + 1;
    // Alternate between digital cyan and vivid blue accent colors
    this.color = Math.random() > 0.3 ? "#00f2fe" : "#4facfe";
    this.pulse = Math.random() * Math.PI;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Bounce off viewport boundaries
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

    // Subtle pulsing effect
    this.pulse += 0.03;

    // Interactive mouse repulsion / tech distortion effect
    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < mouse.radius) {
        const angle = Math.atan2(dy, dx);
        const force = (mouse.radius - distance) / mouse.radius;
        this.x -= Math.cos(angle) * force * 3;
        this.y -= Math.sin(angle) * force * 3;
      }
    }
  }

  draw() {
    ctx.save();
    ctx.beginPath();
    const currentRadius = this.radius + Math.sin(this.pulse) * 0.8;
    ctx.arc(this.x, this.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function initTechGrid() {
  nodes = [];
  // Calculate density based on screen dimensions
  const nodeCount = Math.floor((canvas.width * canvas.height) / 12000);
  for (let i = 0; i < nodeCount; i++) {
    nodes.push(new TechNode());
  }
}
initTechGrid();

function animateTechGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw cyber-tech connecting lines between close nodes
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < maxDistance) {
        const opacity = (1 - distance / maxDistance) * 0.25;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.strokeStyle = `rgba(0, 242, 254, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  // Draw node points
  nodes.forEach((node) => {
    node.update();
    node.draw();
  });

  requestAnimationFrame(animateTechGrid);
}
animateTechGrid();
// 3. Scroll Reveal Animation
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 120;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// 4. Modal Window Logic for Project Details
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".open-modal").forEach((button) => {
  button.addEventListener("click", (e) => {
    const title = e.target.getAttribute("data-title");
    const info = e.target.getAttribute("data-info");

    modalTitle.textContent = title;
    modalText.textContent = info;
    modal.style.display = "flex";
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// 5. Mobile Menu Toggle
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

mobileMenu.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ... [your existing script.js code above] ...

// 6. Navbar Scroll Glow & Active Link Highlight
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active navigation item according to visible section
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  let currentSection = '';
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});