/* ════════════════════════════════════════
   PORTFOLIO — GAME UI
   main.js
════════════════════════════════════════ */

'use strict';

// ─── TYPING ANIMATION ───────────────────────────────
const typingLines = [
  "I build games and interactive systems.",
  "I craft multiplayer Roblox experiences.",
  "I engineer high-performance web apps.",
  "I turn ideas into polished products."
];

let tLineIdx = 0, tCharIdx = 0, tDeleting = false, tTimeout;

function typeLoop() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const line = typingLines[tLineIdx];

  if (!tDeleting) {
    el.textContent = line.slice(0, ++tCharIdx);
    if (tCharIdx === line.length) {
      tDeleting = true;
      tTimeout = setTimeout(typeLoop, 2400);
      return;
    }
  } else {
    el.textContent = line.slice(0, --tCharIdx);
    if (tCharIdx === 0) {
      tDeleting = false;
      tLineIdx = (tLineIdx + 1) % typingLines.length;
      tTimeout = setTimeout(typeLoop, 400);
      return;
    }
  }
  setTimeout(typeLoop, tDeleting ? 40 : 70);
}

typeLoop();

// ─── COUNTER ANIMATION ──────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = +el.dataset.target;
    const dur = 1400;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + '+';
    }
    requestAnimationFrame(step);
  });
}

// ─── SECTION SWITCHING ──────────────────────────────
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
let currentSection = 'home';

function switchSection(sectionId) {
  if (sectionId === currentSection) return;

  // Update sections
  sections.forEach(s => s.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (!target) return;
  target.classList.add('active');

  // Update nav
  navItems.forEach(item => {
    item.classList.toggle('active', item.dataset.section === sectionId);
  });

  currentSection = sectionId;

  // Close mobile sidebar
  closeMobileSidebar();

  // Reset + trigger reveals for new section
  requestAnimationFrame(() => {
    triggerReveals(target);
    if (sectionId === 'home') animateCounters();
    if (sectionId === 'skills') animateSkillBars();
  });
}

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    switchSection(item.dataset.section);
  });
});

// Trigger initial section
setTimeout(() => {
  triggerReveals(document.getElementById('home'));
  animateCounters();
}, 100);

// ─── REVEAL ON SCROLL / VIEW ───────────────────────
function triggerReveals(container) {
  const reveals = container.querySelectorAll('.reveal');
  reveals.forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 80);
  });
}

// ─── SKILL BARS ANIMATION ───────────────────────────
let skillsAnimated = false;
function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  setTimeout(() => {
    document.querySelectorAll('.sb-fill, .sc-fill').forEach(bar => {
      bar.classList.add('animated');
    });
  }, 200);
}

// Reset when re-entering skills
const origSwitch = switchSection;
// Wrap switch to reset skills if re-entering
const _switchSection = function(id) {
  if (id === 'skills') skillsAnimated = false;
  origSwitch(id);
};
window.switchSection = _switchSection;

// ─── FILTER TABS ─────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.proj-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? 'block' : 'none';
      if (match) {
        card.style.animation = 'fadeSection 0.3s ease both';
      }
    });
  });
});

// ─── MODAL ──────────────────────────────────────────
const backdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');

window.openModal = function(templateId) {
  const tpl = document.getElementById(templateId);
  if (!tpl) return;
  modalContent.innerHTML = '';
  modalContent.appendChild(tpl.content.cloneNode(true));
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ─── MOBILE SIDEBAR ─────────────────────────────────
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarToggle = document.getElementById('sidebarToggle');

function openMobileSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

sidebarToggle.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeMobileSidebar() : openMobileSidebar();
});
sidebarOverlay.addEventListener('click', closeMobileSidebar);

// ─── CONTACT FORM ────────────────────────────────────
window.submitForm = function() {
  const name    = document.getElementById('contactName')?.value.trim();
  const email   = document.getElementById('contactEmail')?.value.trim();
  const message = document.getElementById('contactMessage')?.value.trim();

  if (!name || !email || !message) {
    // Shake invalid fields
    [contactName, contactEmail, contactMessage].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.value.trim()) {
        el.style.borderColor = 'rgba(255,71,87,0.6)';
        el.style.boxShadow = '0 0 12px rgba(255,71,87,0.2)';
        setTimeout(() => {
          el.style.borderColor = '';
          el.style.boxShadow = '';
        }, 1500);
      }
    });
    return;
  }

  // Simulate submission
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.style.opacity = '0';
  form.style.transform = 'translateY(-10px)';
  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'block';
    success.style.animation = 'fadeSection 0.4s ease';
  }, 300);
};

// ─── CUSTOM CURSOR ───────────────────────────────────
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left  = mouseX + 'px';
  cursorDot.style.top   = mouseY + 'px';
});

// Smooth ring follow
function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect
const hoverEls = document.querySelectorAll(
  'a, button, .nav-item, .proj-card, .feat-card, .filter-btn, .tool-chip, .sc-card, .social-link'
);
hoverEls.forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});

// Also apply dynamically for modal content
backdrop.addEventListener('mouseenter', () => {
  backdrop.querySelectorAll('button, a').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
});

// Hide cursor on leave
document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity = '0';
  cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity = '1';
  cursorRing.style.opacity = '1';
});


// แก้ไขฟังก์ชัน loadProjects ใน main.js
async function loadProjects() {
  const response = await fetch('projects.json?v=' + Date.now());
  const projects = await response.json();
  const grid = document.querySelector('.projects-grid');
  if(!grid) return;
  grid.innerHTML = '';

  projects.forEach(proj => {
    // กำหนดสีตามสถานะ
    const statusMap = {
      'doing': { text: 'กำลังทำ', color: '#ffaa00' },
      'pending': { text: 'รอชำระเงิน', color: '#ff4466' },
      'completed': { text: 'เสร็จสิ้น', color: '#00ff88' }
    };
    const s = statusMap[proj.status] || { text: 'เสร็จสิ้น', color: '#00ff88' };

    // เลือกโชว์รูปหรือไอคอน
    const mediaHTML = (proj.image) 
      ? `<div class="project-img-container"><img src="${proj.image}" class="project-card-img"></div>`
      : `<div class="project-img-temp"><i class="fa-solid ${proj.icon}"></i></div>`;

    const card = `
      <div class="project-card" data-modal="${proj.id}">
        ${mediaHTML}
        <div class="project-info">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <div class="project-category">${proj.category}</div>
            <span style="font-size:0.6rem; color:${s.color}; border:1px solid ${s.color}; padding:2px 6px; border-radius:4px; box-shadow: 0 0 5px ${s.color}66;">${s.text}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-excerpt">${proj.excerpt}</p>
        </div>
      </div>
    `;
    grid.insertAdjacentHTML('beforeend', card);
  });
}


loadProjects();

// เพิ่มฟังก์ชันช่วยสร้าง Badge สีตามสถานะ
const getStatusBadge = (status) => {
  const map = {
    'doing': { text: 'กำลังทำ', color: '#ffcc00' },
    'pending': { text: 'รอชำระเงิน', color: '#ff3366' },
    'completed': { text: 'เสร็จสิ้น', color: '#00ff88' }
  };
  const s = map[status] || { text: 'Unknown', color: '#888' };
  return `<span class="status-badge" style="border-color: ${s.color}; color: ${s.color}">${s.text}</span>`;
};

// นำไปแทรกในการสร้างการ์ด HTML
// ${getStatusBadge(proj.status)}

// ─── PARTICLE CANVAS ─────────────────────────────────
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');
let particles = [];
let W, H;

function resizeCanvas() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});
resizeCanvas();

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.r  = Math.random() * 1.5 + 0.3;
    this.life = Math.random();
    this.color = Math.random() > 0.5 ? '0, 191, 255' : '122, 92, 255';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life += 0.002;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    const alpha = 0.4 + Math.sin(this.life * Math.PI * 2) * 0.3;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${alpha})`;
    ctx.fill();
  }
}

function initParticles() {
  const count = Math.floor((W * H) / 14000);
  particles = Array.from({ length: count }, () => new Particle());
}
initParticles();

// Draw connections between close particles
function drawConnections() {
  const maxDist = 100;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.12;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0, 191, 255, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── GRID SCAN LINE EFFECT (subtle) ──────────────────
// Adds a faint moving horizontal scan line to the body
(function scanLine() {
  const line = document.createElement('div');
  line.style.cssText = `
    position: fixed;
    left: 0; top: 0;
    width: 100%; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,191,255,0.08), transparent);
    pointer-events: none;
    z-index: 9990;
    animation: scan 8s linear infinite;
  `;
  const style = document.createElement('style');
  style.textContent = `
    @keyframes scan {
      0%   { top: -2px; }
      100% { top: 100vh; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(line);
})();

// ─── GLITCH EFFECT ON TITLE ──────────────────────────
function glitchTitle() {
  const titles = document.querySelectorAll('.sh-title, .home-heading');
  titles.forEach(el => {
    const orig = el.textContent;
    const chars = '▓▒░█▌▐▀▄■□●○◆◇★☆';
    let steps = 0;
    const maxSteps = 5;

    const interval = setInterval(() => {
      if (steps >= maxSteps) {
        el.textContent = orig;
        clearInterval(interval);
        return;
      }
      el.textContent = orig.split('').map((c, i) =>
        Math.random() > 0.85 ? chars[Math.floor(Math.random() * chars.length)] : c
      ).join('');
      steps++;
    }, 60);
  });
}

// Trigger glitch on section switch
navItems.forEach(item => {
  item.addEventListener('click', () => {
    setTimeout(glitchTitle, 400);
  });
});

// ─── BUTTON CLICK RIPPLE ─────────────────────────────
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn, .btn-sm, .filter-btn, .nav-item');
  if (!btn) return;

  const ripple = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `
    position: absolute;
    width: ${size}px; height: ${size}px;
    left: ${e.clientX - rect.left - size/2}px;
    top:  ${e.clientY - rect.top  - size/2}px;
    background: rgba(0,191,255,0.15);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.5s ease-out forwards;
    pointer-events: none;
  `;
  if (getComputedStyle(btn).position === 'static') {
    btn.style.position = 'relative';
  }
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);
});

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ─── CONSOLE EASTER EGG ──────────────────────────────
console.log('%c\n██████╗ ███████╗██╗   ██╗\n██╔══██╗██╔════╝██║   ██║\n██║  ██║█████╗  ██║   ██║\n██║  ██║██╔══╝  ╚██╗ ██╔╝\n██████╔╝███████╗ ╚████╔╝\n╚═════╝ ╚══════╝  ╚═══╝\n',
  'color: #00bfff; font-family: monospace; font-size: 10px;'
);
console.log('%c// Portfolio loaded. Version 2.4.1', 'color: #7a5cff; font-family: monospace;');
console.log('%c// Built with ❤ and too much coffee.', 'color: #39ff8a; font-family: monospace;');
