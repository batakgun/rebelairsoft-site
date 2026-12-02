// Kit listesindeki satır ile operatör üzerindeki numarayı birlikte vurgula.
const markers = new Map([...document.querySelectorAll('.kit-markers li')].map((m) => [m.dataset.item, m]));
document.querySelectorAll('.kit-items li[data-item]').forEach((row) => {
  const marker = markers.get(row.dataset.item);
  if (!marker) return;
  row.addEventListener('pointerenter', () => { row.classList.add('is-active'); marker.classList.add('is-active'); });
  row.addEventListener('pointerleave', () => { row.classList.remove('is-active'); marker.classList.remove('is-active'); });
});

// Desen şeridine dokununca büyük önizleme aç.
const zoom = document.querySelector('.kit-zoom');
if (zoom) {
  const zoomImg = zoom.querySelector('img');
  const zoomText = zoom.querySelector('p');
  document.querySelectorAll('.kit-camo-band').forEach((band) => {
    band.addEventListener('click', () => {
      zoomImg.src = band.dataset.zoom;
      const title = [...band.querySelector('span').childNodes].map((n) => n.textContent.trim()).filter(Boolean).join(' · ');
      zoomImg.alt = title;
      zoomText.textContent = title;
      zoom.showModal();
    });
  });
  zoom.querySelector('.kit-zoom-close').addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', (event) => { if (event.target === zoom) zoom.close(); });
}

// Ekipman listesi görünür olunca zorunlu parçaların ikonları yukarıdan aşağı bir kez tek tek yanar.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const list = document.querySelector('.kit-right');
  const icons = [...document.querySelectorAll('.kit-items li:has(.tag-req) .kit-ico')];
  if (list && icons.length) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      icons.forEach((ico, i) => { ico.style.animationDelay = `${i * 140}ms`; ico.classList.add('is-check'); });
    }, { threshold: .25 });
    io.observe(list);
  }
}
