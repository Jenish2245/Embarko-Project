const canvas = document.querySelector('#scene');
const ctx = canvas.getContext('2d');
let width, height, points = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = canvas.width = innerWidth * dpr;
  height = canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resize);
resize();

const mouse = { x: -1000, y: -1000 };
window.addEventListener('pointermove', event => { mouse.x = event.clientX; mouse.y = event.clientY; });

for (let i = 0; i < 90; i++) {
  points.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16 });
}

function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.fillStyle = '#05070d';
  ctx.fillRect(0, 0, innerWidth, innerHeight);

  const glow = ctx.createRadialGradient(innerWidth * .72, innerHeight * .4, 0, innerWidth * .72, innerHeight * .4, innerWidth * .5);
  glow.addColorStop(0, 'rgba(22, 91, 93, .18)');
  glow.addColorStop(.5, 'rgba(35, 20, 55, .07)');
  glow.addColorStop(1, 'rgba(5, 7, 13, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, innerWidth, innerHeight);

  points.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
    ctx.fillStyle = 'rgba(88, 240, 221, .28)';
    ctx.fillRect(p.x, p.y, 1, 1);

    const md = (p.x - mouse.x) ** 2 + (p.y - mouse.y) ** 2;
    if (md < 10000) {
      ctx.strokeStyle = 'rgba(88, 240, 221, .12)';
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
  });

  ctx.strokeStyle = 'rgba(88, 240, 221, .025)';
  ctx.lineWidth = 1;
  for (let x = 0; x < innerWidth; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, innerHeight); ctx.stroke(); }
  for (let y = 0; y < innerHeight; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(innerWidth, y); ctx.stroke(); }
  requestAnimationFrame(draw);
}
draw();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.animate([{ opacity: 0, transform: 'translateY(35px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
  });
}, { threshold: .12 });
document.querySelectorAll('.project-card, .about-grid, .contact h2').forEach(el => observer.observe(el));
