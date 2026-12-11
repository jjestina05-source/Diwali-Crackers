// 1. Subtle Animated Fireworks Background
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 480;
canvas.height = 720;

const particles = [];
const colors = ['#f5c351', '#ff5e7e', '#4deeea', '#ffe396', '#ff9a3c'];

function createBurst(x, y) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 28; i++) {
    const angle = (Math.PI * 2 * i) / 28;
    const speed = Math.random() * 2.5 + 1;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.03) {
    createBurst(
      Math.random() * canvas.width,
      Math.random() * (canvas.height * 0.55)
    );
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 0.018;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// 2. Interactive Offer Alert / Link Handler
document.getElementById('orderBtn').addEventListener('click', function () {
  console.log('Diwali 25% Gift Box Offer Clicked!');
});
