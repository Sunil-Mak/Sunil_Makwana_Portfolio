document.addEventListener('DOMContentLoaded', () => {
  const reveals = Array.from(document.querySelectorAll('.reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  reveals.forEach((element) => observer.observe(element));

  const navLinks = Array.from(document.querySelectorAll('.navbar a'));
  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      link.animate(
        [
          { transform: 'translateY(0)' },
          { transform: 'translateY(-2px)' },
          { transform: 'translateY(0)' },
        ],
        { duration: 220, easing: 'ease-out' }
      );
    });
  });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    const tiltCards = Array.from(document.querySelectorAll('.tilt-card'));
    const maxTilt = 8;

    tiltCards.forEach((card) => {
      let frame = null;

      const handleMove = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - y) * maxTilt * 2;

        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`;
        });
      };

      const resetTilt = () => {
        if (frame) cancelAnimationFrame(frame);
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)';
      };

      card.addEventListener('mousemove', handleMove);
      card.addEventListener('mouseleave', resetTilt);
      card.addEventListener('blur', resetTilt);
    });
  }
});
