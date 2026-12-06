const heroArtwork = document.querySelector('.hero-visual');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let heroFrame = 0;
let artworkOffset = 0;

function moveHeroArtwork() {
  heroFrame = 0;
  const offset = motionPreference.matches ? 0 : Math.max(0, Math.min(window.scrollY * 0.11, 42));
  if (offset === artworkOffset) return;
  artworkOffset = offset;
  heroArtwork.style.setProperty('--hero-shift', offset + 'px');
}

function queueHeroMotion() {
  if (!heroFrame) heroFrame = requestAnimationFrame(moveHeroArtwork);
}

window.addEventListener('scroll', queueHeroMotion, { passive: true });
motionPreference.addEventListener('change', queueHeroMotion);
queueHeroMotion();
