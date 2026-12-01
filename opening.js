const video = document.querySelector('#opening-video');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function syncMotion() {
  if (motion.matches) {
    video.pause();
    return;
  }
  video.play().catch(() => {});
}

motion.addEventListener('change', syncMotion);
syncMotion();
