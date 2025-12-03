// script.js - full replacement
// Continuous falling small hearts + occasional random pop hearts

// ----- continuous falling hearts (small confetti hearts) -----
function startFallingHearts() {
  const spawnEvery = 150; // ms between small falling hearts
  // create and append hearts repeatedly
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'falling-heart';        // CSS controls size + animation
    h.innerHTML = '❤';                    // small heart symbol
    // random horizontal position across the viewport
    h.style.left = (Math.random() * 100) + 'vw';
    // small random size variety
    const s = 8 + Math.random() * 12; // 8px - 20px
    h.style.fontSize = s + 'px';
    // random animation duration (how fast it falls)
    const dur = 4 + Math.random() * 4; // 4s - 8s
    h.style.animationDuration = dur + 's';
    // slight horizontal sway via CSS animation; we can set delay also
    h.style.animationDelay = '0s';
    document.body.appendChild(h);
    // remove after animation ends (keep a safe extra time)
    setTimeout(() => {
      if (h.parentNode) h.parentNode.removeChild(h);
    }, (dur + 0.5) * 1000);
  }, spawnEvery);
}

// ----- random pop hearts (appear anywhere, scale up, then fade) -----
function startRandomPopHearts() {
  // spawn a pop heart every N milliseconds (you can lower/raise)
  const spawnEvery = 900; // spawn one pop heart roughly every 0.9s
  setInterval(() => {
    const p = document.createElement('div');
    p.className = 'pop-heart';
    p.textContent = '❤️';
    // random position anywhere inside viewport with a margin
    const margin = 5; // percent margin to avoid edges
    const left = margin + Math.random() * (100 - margin * 2);
    const top = margin + Math.random() * (100 - margin * 2);
    p.style.left = left + 'vw';
    p.style.top = top + 'vh';
    // small random rotation so they look varied
    p.style.transform = `translate(-50%, -50%) rotate(${(Math.random()*40-20)}deg)`;
    // random scale
    const scale = 0.9 + Math.random() * 0.7; // ~0.9 - 1.6
    p.style.fontSize = (18 * scale) + 'px';
    // random TTL (how long it stays)
    const ttl = 1200 + Math.random() * 1600; // 1.2s - 2.8s
    document.body.appendChild(p);
    // remove after animation (pop animation is ~ttl)
    setTimeout(() => {
      if (p.parentNode) p.parentNode.removeChild(p);
    }, ttl + 200);
  }, spawnEvery);
}

// ----- utility: start both effects when page loads -----
window.addEventListener('load', () => {
  // if you want to start only one, comment out the other line
  startFallingHearts();
  startRandomPopHearts();
});



 