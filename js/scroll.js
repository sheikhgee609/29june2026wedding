/**
 * scroll.js — Scroll-triggered reveal animations
 */

function initScrollReveal() {
  const sections = document.querySelectorAll(
    '.bismillah-section, .couple-section, .events-section, ' +
    '.countdown-section, .rsvp-section, .wishes-section, .invite-footer'
  );

  sections.forEach(el => {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(el => observer.observe(el));

  // Also animate children inside event cards and wish cards
  const cards = document.querySelectorAll('.event-card, .wish-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.6s ${i * 0.15}s ease, transform 0.6s ${i * 0.15}s ease`;
  });

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => cardObserver.observe(card));
}

// Called after full invite is shown
document.addEventListener('DOMContentLoaded', () => {
  // Watch for when full-invite becomes visible
  const fullInvite = document.getElementById('fullInvite');
  if (!fullInvite) return;

  const mo = new MutationObserver(() => {
    if (fullInvite.classList.contains('visible')) {
      setTimeout(initScrollReveal, 100);
      mo.disconnect();
    }
  });

  mo.observe(fullInvite, { attributes: true, attributeFilter: ['class'] });
});
