import './style.css';
import { initThreeBg } from './three-bg.js';

// Initialize Three.js Background
initThreeBg();

// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: Stop observing once visible if we don't want it to fade out again
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in, .fade-up').forEach((el) => {
    observer.observe(el);
});



// "Glitch" effect trigger for AFOS randomly
const glitchText = document.querySelector('.glitch-text');
if (glitchText) {
    setInterval(() => {
        glitchText.style.textShadow = `
      ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 2px rgba(255,0,0,0.7),
      ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 2px rgba(0,0,255,0.7)
    `;
        setTimeout(() => {
            glitchText.style.textShadow = '0 0 20px rgba(255, 31, 61, 0.5)';
        }, 100);
    }, 3000);
}
