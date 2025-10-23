const toggle = document.getElementById("toggleTheme");
const bgBtn = document.getElementById("bgColorBtn");
const bgColors = ["#121212", "#1a1a1a", "#fff9c4"]; // dim, dark, light yellow
let colorIndex = 0;

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

bgBtn.addEventListener("click", () => {
  colorIndex = (colorIndex + 1) % bgColors.length;
  document.body.style.backgroundColor = bgColors[colorIndex];
});

/* Animated background (floating particles inspired by Arena Breakout) */
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 80; i++) {
  // fewer, dimmer particles
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    color: `rgba(0,255,255,0.2)`,
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x > canvas.width || p.x < 0) p.dx *= -1;
    if (p.y > canvas.height || p.y < 0) p.dy *= -1;
  });
  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
