/* ── PRELOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 1800);
});

/* ── PAGE ROUTER ── */
const pages = ['home', 'about', 'schools', 'admissions', 'contact'];
let currentPage = 'home';

function nav(id) {
  pages.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.toggle('active', p === id);
  });
  currentPage = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  ['home', 'about', 'schools', 'admissions', 'contact'].forEach(p => {
    const el = document.getElementById('nl-' + p);
    if (el) el.classList.toggle('active', p === id);
  });
  setTimeout(initReveal, 120);
  updateNavSolid();
}

/* ── SCROLL EVENTS ── */
function updateNavSolid() {
  document.getElementById('nav').classList.toggle('solid', window.scrollY > 60);
}

window.addEventListener('scroll', () => {
  updateNavSolid();
  const doc = document.documentElement;
  const pct = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100;
  document.getElementById('scroll-progress').style.width = pct + '%';
  document.getElementById('btt').classList.toggle('show', window.scrollY > 400);
  checkCounters();
});

/* ── HERO SLIDER ── */
let slide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function goSlide(n) {
  slides[slide].classList.remove('on'); dots[slide].classList.remove('on');
  slide = n;
  slides[slide].classList.add('on'); dots[slide].classList.add('on');
}
setInterval(() => goSlide((slide + 1) % slides.length), 5200);

/* ── TESTIMONIAL SLIDER ── */
let tSlide = 0;
const tSlides = document.querySelectorAll('.testi-slide');
const tDots = document.querySelectorAll('.testi-dot');

function goTesti(n) {
  tSlides[tSlide].classList.remove('on'); tDots[tSlide].classList.remove('on');
  tSlide = n;
  tSlides[tSlide].classList.add('on'); tDots[tSlide].classList.add('on');
}
setInterval(() => goTesti((tSlide + 1) % tSlides.length), 5800);

/* ── COUNTER ANIMATION ── */
function animateCounter(el) {
  const target = +el.getAttribute('data-count');
  const duration = 1800;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString();
    if (el.hasAttribute('data-suffix')) el.textContent += el.getAttribute('data-suffix');
  }, step);
}

let countersRun = false;
function checkCounters() {
  if (countersRun) return;
  const section = document.querySelector('.stats-grid');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersRun = true;
    document.querySelectorAll('.stat-num[data-count]').forEach(animateCounter);
  }
}
window.addEventListener('scroll', checkCounters);

/* ── SCROLL REVEAL ── */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('up'), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.page.active .reveal, .page.active .reveal-left, .page.active .reveal-right').forEach(el => {
    if (!el.classList.contains('up')) obs.observe(el);
  });
  checkCounters();
}
initReveal();

/* ── PROGRAM FILTER ── */
function filterPrograms(cat) {
  document.querySelectorAll('.filter-btn').forEach(b => {
    const isAll = cat === 'all' && b.textContent.includes('All');
    const match = b.textContent.toLowerCase().includes(cat);
    b.classList.toggle('active', isAll || match);
  });
  document.querySelectorAll('.program-card').forEach(c => {
    const show = cat === 'all' || c.dataset.cat === cat;
    c.classList.toggle('visible', show);
  });
}

/* ── MOBILE MENU ── */
function toggleMob(open) {
  document.getElementById('mob-menu').classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

/* ── SEARCH OVERLAY ── */
function toggleSearch(open) {
  document.getElementById('search-overlay').classList.toggle('open', open);
  if (open) setTimeout(() => document.getElementById('searchInput').focus(), 100);
  document.body.style.overflow = open ? 'hidden' : '';
}

function searchFor(q) {
  document.getElementById('searchInput').value = q;
  toggleSearch(false);
  if (q.toLowerCase().includes('admiss') || q.toLowerCase().includes('apply')) { nav('admissions'); }
  else if (q.toLowerCase().includes('mba') || q.toLowerCase().includes('programme')) { nav('schools'); }
  else if (q.toLowerCase().includes('contact')) { nav('contact'); }
  else if (q.toLowerCase().includes('open')) { nav('home'); }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { toggleSearch(false); toggleMob(false); }
});

/* ── COOKIE ── */
setTimeout(() => {
  if (!localStorage.getItem('mrd-cookie')) document.getElementById('cookie').classList.add('show');
}, 2200);

function cookieChoice(accept) {
  localStorage.setItem('mrd-cookie', accept ? 'accepted' : 'declined');
  document.getElementById('cookie').classList.remove('show');
}

/* ── NEWSLETTER ── */
function subNewsletter() {
  const v = document.getElementById('nl-email').value.trim();
  if (!v || !v.includes('@')) { alert('Please enter a valid email.'); return; }

  // Save to localStorage
  const subs = JSON.parse(localStorage.getItem('mrd-subscribers') || '[]');
  if (!subs.find(s => s.email === v)) {
    subs.push({ email: v, date: new Date().toISOString() });
    localStorage.setItem('mrd-subscribers', JSON.stringify(subs));
  }

  document.getElementById('nl-ok').style.display = 'block';
  document.getElementById('nl-email').value = '';
}

/* ── FAQ ACCORDION ── */
document.addEventListener('click', e => {
  const q = e.target.closest('.faq-q');
  if (!q) return;
  const item = q.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(i => i.classList.remove('open'));
  if (!isOpen) { item.classList.add('open'); q.classList.add('open'); }
});

/* ── WORD COUNT ── */
function updateWC() {
  const words = document.getElementById('st').value.trim().split(/\s+/).filter(w => w).length;
  document.getElementById('wc').textContent = words + ' / 500 words';
}

/* ── FILE UPLOAD ── */
const uploadedFiles = [];

function handleUpload(input) {
  Array.from(input.files).forEach(f => {
    if (uploadedFiles.find(x => x.name === f.name)) return;
    uploadedFiles.push(f);
    const d = document.createElement('div');
    d.className = 'f-item';
    d.innerHTML = `<span>📄 ${f.name} <small style="color:var(--dim)">${(f.size / 1024).toFixed(0)}KB</small></span><button class="f-rm" onclick="removeFile('${f.name}',this)">✕</button>`;
    document.getElementById('flist').appendChild(d);
  });
  input.value = '';
}

function removeFile(name, btn) {
  const i = uploadedFiles.findIndex(f => f.name === name);
  if (i > -1) uploadedFiles.splice(i, 1);
  btn.parentElement.remove();
}

/* ── MULTI-STEP FORM ── */
let curStep = 1;
const totalSteps = 4;

function validateStep(s) {
  let ok = true;
  if (s === 1) {
    const checks = [
      { id: 'fn', fg: 'fg-fn', test: v => v.trim().length > 0 },
      { id: 'ln', fg: 'fg-ln', test: v => v.trim().length > 0 },
      { id: 'em', fg: 'fg-em', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: 'ph', fg: 'fg-ph', test: v => v.trim().length > 5 },
      { id: 'db', fg: 'fg-db', test: v => v.length > 0 },
      { id: 'nt', fg: 'fg-nt', test: v => v !== '' },
    ];
    checks.forEach(c => {
      const el = document.getElementById(c.id);
      const fg = document.getElementById(c.fg);
      if (!c.test(el.value)) { fg.classList.add('err'); ok = false; }
      else fg.classList.remove('err');
    });
  }
  if (s === 2) {
    const checks = [
      { id: 'ps', fg: 'fg-ps', test: v => v.trim().length > 0 },
      { id: 'pd', fg: 'fg-pd', test: v => v.trim().length > 0 },
      { id: 'gr', fg: 'fg-gr', test: v => v.trim().length > 0 },
    ];
    checks.forEach(c => {
      const el = document.getElementById(c.id);
      const fg = document.getElementById(c.fg);
      if (!c.test(el.value)) { fg.classList.add('err'); ok = false; }
      else fg.classList.remove('err');
    });
  }
  if (s === 3) {
    const scOk = document.getElementById('sc').value !== '';
    const prOk = document.getElementById('pr').value !== '';
    const stOk = document.getElementById('st').value.trim().split(/\s+/).filter(w => w).length >= 50;
    const tcOk = document.getElementById('tc').checked;
    document.getElementById('fg-sc').classList.toggle('err', !scOk);
    document.getElementById('fg-pr').classList.toggle('err', !prOk);
    document.getElementById('fg-st').classList.toggle('err', !stOk);
    if (!scOk || !prOk || !stOk) ok = false;
    if (!tcOk) { ok = false; alert('Please agree to the Terms & Conditions to proceed.'); }
  }
  return ok;
}

function populateReview() {
  const v = id => document.getElementById(id).value || '—';
  document.getElementById('rv-name').textContent = (v('fn') + ' ' + v('ln')).trim();
  document.getElementById('rv-email').textContent = v('em');
  document.getElementById('rv-phone').textContent = v('ph');
  document.getElementById('rv-nat').textContent = v('nt');
  document.getElementById('rv-dob').textContent = v('db');
  document.getElementById('rv-city').textContent = v('ct') || '—';
  document.getElementById('rv-school').textContent = v('ps');
  document.getElementById('rv-deg').textContent = v('pd');
  document.getElementById('rv-grade').textContent = v('gr');
  document.getElementById('rv-ep').textContent = v('ep') || 'Not specified';
  document.getElementById('rv-sc').textContent = v('sc');
  document.getElementById('rv-pr').textContent = v('pr');
  document.getElementById('rv-sm').textContent = v('sm');
  document.getElementById('rv-sk').textContent = v('sk') || 'None';
}

function setStep(n) {
  document.querySelectorAll('.f-panel').forEach((p, i) => p.classList.toggle('active', i + 1 === n));
  for (let i = 1; i <= totalSteps; i++) {
    const sn = document.getElementById('sn' + i);
    sn.classList.remove('active', 'done');
    if (i < n) sn.classList.add('done');
    else if (i === n) sn.classList.add('active');
    if (i < totalSteps) {
      const sl = document.getElementById('sl' + i);
      if (sl) sl.classList.toggle('done', i < n);
    }
  }
  curStep = n;
  document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function nextP(from) { if (!validateStep(from)) return; if (from === 3) populateReview(); setStep(from + 1); }
function prevP(from) { setStep(from - 1); }

function submitApp() {
  // Collect all form data and save to localStorage
  const v = id => document.getElementById(id) ? document.getElementById(id).value || '' : '';
  const application = {
    id: 'APP-' + Date.now(),
    submittedAt: new Date().toISOString(),
    status: 'Pending',
    personal: {
      firstName: v('fn'), lastName: v('ln'),
      email: v('em'), phone: v('ph'),
      dob: v('db'), nationality: v('nt'),
      city: v('ct'), gender: v('gd'),
      referral: v('ref')
    },
    academic: {
      school: v('ps'), degree: v('pd'),
      grade: v('gr'), gradYear: v('gy'),
      englishProf: v('ep'), workExp: v('we')
    },
    programme: {
      school: v('sc'), programme: v('pr'),
      studyMode: v('sm'), scholarship: v('sk'),
      statement: v('st')
    },
    files: uploadedFiles.map(f => f.name)
  };

  const apps = JSON.parse(localStorage.getItem('mrd-applications') || '[]');
  apps.unshift(application);
  localStorage.setItem('mrd-applications', JSON.stringify(apps));

  // Show success screen
  document.querySelectorAll('.f-panel').forEach(p => p.style.display = 'none');
  document.getElementById('stepBar').style.display = 'none';
  document.querySelectorAll('.form-shell>p, .form-shell>.label, .form-shell>h2').forEach(e => e.style.display = 'none');
  document.getElementById('f-success').style.display = 'block';
  document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' });
}

function scrollToForm() {
  setTimeout(() => {
    const el = document.getElementById('apply-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 250);
}

/* ── CONTACT FORM ── */
function submitContact() {
  const n = document.getElementById('cn').value.trim();
  const e = document.getElementById('ce').value.trim();
  const s = document.getElementById('cs').value;
  const m = document.getElementById('cm').value.trim();
  if (!n || !e || !m) { alert('Please fill in all required fields.'); return; }
  if (!e.includes('@')) { alert('Please enter a valid email.'); return; }

  // Save to localStorage
  const enquiry = {
    id: 'ENQ-' + Date.now(),
    submittedAt: new Date().toISOString(),
    status: 'Unread',
    name: n, email: e, subject: s, message: m
  };
  const enquiries = JSON.parse(localStorage.getItem('mrd-enquiries') || '[]');
  enquiries.unshift(enquiry);
  localStorage.setItem('mrd-enquiries', JSON.stringify(enquiries));

  document.getElementById('c-success').style.display = 'block';
  document.getElementById('cn').value = '';
  document.getElementById('ce').value = '';
  document.getElementById('cm').value = '';
}
