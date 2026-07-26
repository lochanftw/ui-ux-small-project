

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initParallax();
  initStampSystem();
});

function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem('mm-portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('mm-portfolio-theme', newTheme);
  });
}

function initParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
  if (parallaxElements.length === 0) return;

  let currentScrollY = 0;
  let targetScrollY = 0;

  window.addEventListener('scroll', () => {
    targetScrollY = window.pageYOffset || document.documentElement.scrollTop;
  }, { passive: true });

  function updateParallax() {
    currentScrollY += (targetScrollY - currentScrollY) * 0.1; 

    parallaxElements.forEach(el => {

      const rect = el.getBoundingClientRect();
      const inViewport = (
        rect.bottom > -100 &&
        rect.top < window.innerHeight + 100
      );

      if (inViewport) {
        const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0;
        const offset = currentScrollY * speed;
        el.style.setProperty('--parallax-y', `${offset}px`);
      }
    });

    requestAnimationFrame(updateParallax);
  }
  updateParallax();
}

function initStampSystem() {
  const stampCanvas = document.getElementById('stamp-canvas');
  if (!stampCanvas) return;

  const stampColors = [
    '#C4858A', 
    '#C0603D', 
    '#D4A95A', 
    '#7A9E7E', 
    '#5B7A94', 
    '#5C3A5E', 
    '#E8725A', 
    '#A698B8'  
  ];

  const stampTemplates = [

    (color) => `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>`,

    (color) => `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,

    (color) => `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,

    (color) => `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"><path d="M3 12c0-5 4-9 9-9s9 4 9 9s-4 9-9 9s-9-4-9-9zM6 12c0-3 3-6 6-6s6 3 6 6s-3 6-6 6s-6-3-6-6z"/></svg>`,

    (color) => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round"><path d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17"/></svg>`
  ];

  document.addEventListener('click', (e) => {

    const isInteractive = e.target.closest('.interactive-element, a, button, select, input, textarea, [role="button"], #theme-toggle');
    if (isInteractive) return;

    const x = e.pageX;
    const y = e.pageY;

    const randomColor = stampColors[Math.floor(Math.random() * stampColors.length)];
    const randomTemplate = stampTemplates[Math.floor(Math.random() * stampTemplates.length)];
    const rotation = Math.floor(Math.random() * 90) - 45; 
    const scale = (Math.random() * 0.4 + 0.8).toFixed(2); 

    const stampEl = document.createElement('div');
    stampEl.className = 'interactive-stamp';
    stampEl.style.left = `${x}px`;
    stampEl.style.top = `${y}px`;
    stampEl.style.setProperty('--stamp-rotation', `${rotation}deg`);
    stampEl.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`;

    stampEl.innerHTML = randomTemplate(randomColor);

    stampCanvas.appendChild(stampEl);

    setTimeout(() => {
      stampEl.style.transition = 'opacity 1s ease, transform 1s ease';
      stampEl.style.opacity = '0';
      stampEl.style.transform = `translate(-50%, -50%) scale(${scale * 0.5}) rotate(${rotation + 20}deg)`;
      
      setTimeout(() => {
        stampEl.remove();
      }, 1000);
    }, 5000);
  });
}
