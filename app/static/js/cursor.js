// Custom cursor + magnetic logo effect
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (prefersReducedMotion || !isFinePointer) return;

  document.body.classList.add('has-custom-cursor');

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const interactiveSelector = 'a, button, .tilt-card, input, textarea, select, [data-cursor-hover]';
  document.querySelectorAll(interactiveSelector).forEach((el) => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('is-active');
      dot.classList.add('is-active');
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('is-active');
      dot.classList.remove('is-active');
    });
  });

  window.addEventListener('mousedown', () => ring.classList.add('is-pressed'));
  window.addEventListener('mouseup', () => ring.classList.remove('is-pressed'));

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });

  // Magnetic pull on the brand logo
  const brand = document.querySelector('.brand');
  if (brand) {
    const strength = 0.35;

    brand.addEventListener('mousemove', (event) => {
      const rect = brand.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      brand.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
    });

    brand.addEventListener('mouseleave', () => {
      brand.style.transform = 'translate(0, 0)';
    });

    brand.addEventListener('mouseenter', () => {
      ring.classList.add('is-logo');
    });
    brand.addEventListener('mouseleave', () => {
      ring.classList.remove('is-logo');
    });
  }
});
