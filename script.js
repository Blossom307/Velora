// ===== VELORA MAIN SCRIPT =====

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const body = document.body;

hamburger.addEventListener('click', () => {
  body.classList.toggle('nav-open'); // toggles hamburger X and nav menu
});

// Optional: close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if(body.classList.contains('nav-open')) {
      body.classList.remove('nav-open');
    }
  });
});


// ===== Smooth Scroll Animation on Scroll =====
const fadeEls = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

fadeEls.forEach(el => appearOnScroll.observe(el));

// ===== Product Carousel (Autoplay) =====
const carousel = document.querySelector('.carousel');
if (carousel) {
  let scrollAmount = 0;
  const slideTimer = setInterval(() => {
    carousel.scrollBy({
      top: 0,
      left: 1,
      behavior: 'smooth'
    });
    scrollAmount += 1;
    if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
      carousel.scrollTo({ left: 0, behavior: 'smooth' });
      scrollAmount = 0;
    }
  }, 30);
}

// ===== FAQ Accordion =====
document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('open'); // toggle open class
    });
  });
});



// ===== Back to Top Smooth Scroll =====
const scrollLinks = document.querySelectorAll('a[href^="#"]');
scrollLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== Optional Header Shadow on Scroll =====
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});





// ===== Subtle Animation Trigger for Testimonials =====
// Animate testimonials when they enter viewport
const testimonialCards = document.querySelectorAll('.testimonial-card');

const testimonialObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      testimonialObserver.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.3 });

testimonialCards.forEach(card => testimonialObserver.observe(card));

document.querySelectorAll('.testimonial-card').forEach(card => {
  card.classList.add('show');
});


const track = document.querySelector('.carousel-track');
let scrollAmount = 0;

function autoScroll() {
  scrollAmount += 1; 
  if (scrollAmount >= track.scrollWidth / 2) {
    scrollAmount = 0; 
  }
  track.style.transform = `translateX(-${scrollAmount}px)`;
  requestAnimationFrame(autoScroll);
}

autoScroll();


