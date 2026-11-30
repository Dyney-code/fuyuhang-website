/* ============ 加载动画 ============ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1200);
});

/* ============ 打字机效果 ============ */
const typedTexts = ['前端开发学习者', 'Web 技术探索者', '工程实践践行者', '持续学习的在校生'];
let textIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById('typing');
function typeEffect() {
  if (!typingEl) return;
  const current = typedTexts[textIndex];
  typingEl.textContent = current.substring(0, charIndex);
  if (!isDeleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 90);
  } else if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1800);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 45);
  } else {
    isDeleting = false;
    textIndex = (textIndex + 1) % typedTexts.length;
    setTimeout(typeEffect, 300);
  }
}
typeEffect();

/* ============ 系统时钟 ============ */
const clockEl = document.getElementById('clock');
if (clockEl) {
  function updateClock() {
    const now = new Date();
    clockEl.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map(n => String(n).padStart(2, '0')).join(':');
  }
  updateClock();
  setInterval(updateClock, 1000);
}

/* ============ 导航菜单 ============ */
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    navToggle.classList.toggle('active');
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });
}

/* ============ 滚动：导航高亮 / 头部 / 回到顶部 ============ */
const header = document.getElementById('header');
const backTop = document.getElementById('backTop');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  backTop.classList.toggle('show', y > 500);
  let current = '';
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= 140) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ============ 鼠标光晕 ============ */
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  let gx = -500, gy = -500, cx = -500, cy = -500;
  document.addEventListener('mousemove', e => { gx = e.clientX; gy = e.clientY; });
  function moveGlow() {
    cx += (gx - cx) * 0.08;
    cy += (gy - cy) * 0.08;
    cursorGlow.style.left = cx + 'px';
    cursorGlow.style.top = cy + 'px';
    requestAnimationFrame(moveGlow);
  }
  moveGlow();
}

/* ============ 滚动揭示动画 ============ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.09 + 's';
  revealObserver.observe(el);
});

/* ============ 数字递增 ============ */
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    let start = 0;
    const duration = 1400;
    const step = 16;
    const timer = setInterval(() => {
      start += target / (duration / step);
      if (start >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start);
      }
    }, step);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.count').forEach(el => countObserver.observe(el));

/* ============ 技能进度条 ============ */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.bar i').forEach((bar, i) => {
      setTimeout(() => { bar.style.width = bar.dataset.width; }, i * 150);
    });
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skills-grid').forEach(el => barObserver.observe(el));

/* ============ 粒子背景 ============ */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function initParticles() {
  const count = Math.min(70, Math.floor(window.innerWidth / 20));
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6
    });
  }
}
initParticles();

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(167, 180, 220, 0.5)';
    ctx.fill();
  });
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(129, 140, 248, ${0.13 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();
