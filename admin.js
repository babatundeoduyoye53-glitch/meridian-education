/* ═══════════════════════════════════════════════════════════
   MERIDIAN ADMIN DASHBOARD — admin.js
═══════════════════════════════════════════════════════════ */

/* ── CREDENTIALS (demo only — never do this in production) ── */
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'meridian2025';

/* ── STATE ── */
let currentAppId = null;
let currentEnqId = null;

/* ══════════════════════════════════════════
   AUTH
══════════════════════════════════════════ */
function doLogin() {
  const u = document.getElementById('l-user').value.trim();
  const p = document.getElementById('l-pass').value;
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem('mrd-admin', '1');
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('dashboard').classList.add('visible');
    init();
    logAction('login', 'Admin signed in', 'Successful login');
  } else {
    document.getElementById('login-err').style.display = 'block';
  }
}

function doLogout() {
  sessionStorage.removeItem('mrd-admin');
  location.reload();
}

// Allow Enter key on login
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('login-screen').style.display !== 'none') {
    doLogin();
  }
});

// Auto-login if session exists
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('mrd-admin')) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('dashboard').classList.add('visible');
    init();
  }
  // Set topbar date
  document.getElementById('topbar-date').textContent = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
});

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
function init() {
  seedDemoData();
  refreshAll();
}

function refreshAll() {
  updateBadges();
  renderOverview();
  renderApps();
  renderEnquiries();
  renderSubscribers();
  renderLog();
}

/* ══════════════════════════════════════════
   DEMO DATA SEED (only if empty)
══════════════════════════════════════════ */
function seedDemoData() {
  // Seed applications
  if (!localStorage.getItem('mrd-applications')) {
    const apps = [
      {
        id: 'APP-1001', submittedAt: '2025-05-10T09:23:00Z', status: 'Shortlisted',
        personal: { firstName: 'Adaeze', lastName: 'Okafor', email: 'adaeze@example.com', phone: '+234 801 234 5678', dob: '1999-03-14', nationality: 'Nigeria', city: 'Lagos', gender: 'Female', referral: 'Alumni Referral' },
        academic: { school: 'University of Lagos', degree: 'B.Sc. Economics', grade: '2:1', gradYear: '2023', englishProf: 'IELTS 7.0+', workExp: '2 years at Zenith Bank as analyst.' },
        programme: { school: 'Meridian Institute of Business', programme: 'MBA (Master of Business Administration)', studyMode: 'Full-time', scholarship: 'Merit-based Scholarship', statement: 'I am passionate about transforming African business landscapes through strategic leadership and innovation. My experience in banking has shown me the critical need for advanced management skills...' },
        files: ['transcript.pdf', 'passport.jpg']
      },
      {
        id: 'APP-1002', submittedAt: '2025-05-12T14:05:00Z', status: 'Pending',
        personal: { firstName: 'Kwame', lastName: 'Asante', email: 'kwame@example.com', phone: '+233 244 567 890', dob: '2001-07-22', nationality: 'Ghana', city: 'Accra', gender: 'Male', referral: 'Google Search' },
        academic: { school: 'KNUST', degree: 'B.Eng. Computer Engineering', grade: 'First Class', gradYear: '2024', englishProf: 'Native speaker', workExp: '' },
        programme: { school: 'Meridian School of Technology', programme: 'MSc Data Science', studyMode: 'Full-time', scholarship: 'Africa Excellence Award', statement: 'Data science represents the frontier of technological innovation. I want to apply machine learning to solve real problems in West Africa...' },
        files: ['degree.pdf']
      },
      {
        id: 'APP-1003', submittedAt: '2025-05-14T11:30:00Z', status: 'Under Review',
        personal: { firstName: 'Isabelle', lastName: 'Moreau', email: 'isabelle@example.com', phone: '+33 6 12 34 56 78', dob: '1998-11-05', nationality: 'France', city: 'Paris', gender: 'Female', referral: 'Education Fair' },
        academic: { school: 'Sciences Po Paris', degree: 'BA Political Science', grade: '3.8 GPA', gradYear: '2022', englishProf: 'TOEFL 100+', workExp: '3 years at EU Commission as policy analyst.' },
        programme: { school: 'Meridian Law & Policy School', programme: 'LLM Public Policy', studyMode: 'Full-time', scholarship: 'Not applying for scholarship', statement: 'Having worked at the EU Commission, I understand the complexity of international governance. This programme will deepen my expertise...' },
        files: ['cv.pdf', 'transcript.pdf', 'reference1.pdf']
      },
      {
        id: 'APP-1004', submittedAt: '2025-05-15T08:45:00Z', status: 'Pending',
        personal: { firstName: 'Ravi', lastName: 'Sharma', email: 'ravi@example.com', phone: '+91 98765 43210', dob: '2000-01-18', nationality: 'India', city: 'Mumbai', gender: 'Male', referral: 'Social Media' },
        academic: { school: 'IIT Bombay', degree: 'B.Tech Computer Science', grade: '9.1 CGPA', gradYear: '2024', englishProf: 'IELTS 7.0+', workExp: '' },
        programme: { school: 'Meridian School of Technology', programme: 'MEng Software Engineering', studyMode: 'Full-time', scholarship: 'Merit-based Scholarship', statement: 'Software engineering is my calling. I want to build systems that scale globally and solve real-world problems...' },
        files: ['transcript.pdf']
      },
      {
        id: 'APP-1005', submittedAt: '2025-05-16T16:20:00Z', status: 'Offered',
        personal: { firstName: 'Amara', lastName: 'Diallo', email: 'amara@example.com', phone: '+221 77 123 4567', dob: '1997-09-30', nationality: 'Senegal', city: 'Dakar', gender: 'Female', referral: 'Agent / Counsellor' },
        academic: { school: 'Université Cheikh Anta Diop', degree: 'Licence Droit', grade: 'Mention Bien', gradYear: '2021', englishProf: 'IELTS 6.0–6.9', workExp: '4 years as legal counsel at a Dakar law firm.' },
        programme: { school: 'Meridian Law & Policy School', programme: 'LLB International Law', studyMode: 'Full-time', scholarship: 'Africa Excellence Award', statement: 'International law is the bridge between nations. I want to represent African interests on the global stage...' },
        files: ['passport.jpg', 'degree.pdf', 'reference1.pdf', 'reference2.pdf']
      }
    ];
    localStorage.setItem('mrd-applications', JSON.stringify(apps));
  }

  // Seed enquiries
  if (!localStorage.getItem('mrd-enquiries')) {
    const enqs = [
      { id: 'ENQ-2001', submittedAt: '2025-05-11T10:15:00Z', status: 'Read', name: 'James Obi', email: 'james@example.com', subject: 'Admissions Enquiry', message: 'Hello, I would like to know more about the MBA programme entry requirements and whether my 2 years of experience qualifies. I have a 2:1 from University of Ibadan.' },
      { id: 'ENQ-2002', submittedAt: '2025-05-13T09:00:00Z', status: 'Unread', name: 'Sophie Chen', email: 'sophie@example.com', subject: 'Scholarship Query', message: 'I am interested in the Africa Excellence Award. I am from China but have been working in Nigeria for 3 years. Do I qualify for this scholarship?' },
      { id: 'ENQ-2003', submittedAt: '2025-05-15T14:30:00Z', status: 'Unread', name: 'David Mensah', email: 'david@example.com', subject: 'Programme Information', message: 'Could you please send me the full curriculum for the MSc Data Science programme? I want to compare it with other universities before making my decision.' },
      { id: 'ENQ-2004', submittedAt: '2025-05-16T11:45:00Z', status: 'Unread', name: 'Fatima Al-Hassan', email: 'fatima@example.com', subject: 'Admissions Enquiry', message: 'I am a UAE national currently working in Dubai. I am interested in the Executive MBA. Can I study part-time while working full-time?' }
    ];
    localStorage.setItem('mrd-enquiries', JSON.stringify(enqs));
  }

  // Seed subscribers
  if (!localStorage.getItem('mrd-subscribers')) {
    const subs = [
      { email: 'newsletter1@example.com', date: '2025-05-08T08:00:00Z' },
      { email: 'newsletter2@example.com', date: '2025-05-09T12:30:00Z' },
      { email: 'newsletter3@example.com', date: '2025-05-11T15:00:00Z' },
      { email: 'newsletter4@example.com', date: '2025-05-14T09:45:00Z' },
      { email: 'newsletter5@example.com', date: '2025-05-16T17:20:00Z' }
    ];
    localStorage.setItem('mrd-subscribers', JSON.stringify(subs));
  }
}

/* ══════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════ */
function showTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('nav-' + tab).classList.add('active');
  const titles = {
    overview: 'Overview', applications: 'Applications',
    enquiries: 'Enquiries', subscribers: 'Subscribers',
    analytics: 'Analytics', activity: 'Activity Log'
  };
  document.getElementById('topbar-title').textContent = titles[tab] || tab;
  document.getElementById('sidebar').classList.remove('mob-open');
  // Render charts only when tab is visible
  if (tab === 'analytics') renderAnalytics();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('mob-open');
}

/* ══════════════════════════════════════════
   BADGES
══════════════════════════════════════════ */
function updateBadges() {
  const apps = getApps();
  const enqs = getEnquiries();
  const subs = getSubscribers();
  const logs = getLogs();
  document.getElementById('badge-apps').textContent = apps.length;
  document.getElementById('badge-enq').textContent = enqs.filter(e => e.status === 'Unread').length;
  document.getElementById('badge-subs').textContent = subs.length;
  document.getElementById('badge-log').textContent = logs.length;
}

/* ══════════════════════════════════════════
   DATA HELPERS
══════════════════════════════════════════ */
function getLogs() { return JSON.parse(localStorage.getItem('mrd-activity-log') || '[]'); }

function logAction(type, title, detail = '') {
  const logs = getLogs();
  logs.unshift({
    id: 'LOG-' + Date.now(),
    type, title, detail,
    time: new Date().toISOString()
  });
  // Keep max 200 entries
  if (logs.length > 200) logs.splice(200);
  localStorage.setItem('mrd-activity-log', JSON.stringify(logs));
  updateBadges();
}

function getApps()        { return JSON.parse(localStorage.getItem('mrd-applications') || '[]'); }
function getEnquiries()   { return JSON.parse(localStorage.getItem('mrd-enquiries') || '[]'); }
function getSubscribers() { return JSON.parse(localStorage.getItem('mrd-subscribers') || '[]'); }

function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function fmtDateTime(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function statusBadge(s) {
  const map = {
    'Pending':      'badge-pending',
    'Under Review': 'badge-review',
    'Shortlisted':  'badge-shortlist',
    'Offered':      'badge-offered',
    'Rejected':     'badge-rejected',
    'Unread':       'badge-unread',
    'Read':         'badge-read'
  };
  return `<span class="badge ${map[s] || 'badge-pending'}">${s}</span>`;
}

/* ══════════════════════════════════════════
   OVERVIEW
══════════════════════════════════════════ */
function renderOverview() {
  const apps = getApps();
  const enqs = getEnquiries();
  const subs = getSubscribers();

  document.getElementById('ov-total-apps').textContent = apps.length;
  document.getElementById('ov-pending').textContent = apps.filter(a => a.status === 'Pending').length;
  document.getElementById('ov-enq').textContent = enqs.length;
  document.getElementById('ov-subs').textContent = subs.length;

  // Recent applications (last 5)
  const recentApps = apps.slice(0, 5);
  document.getElementById('ov-recent-apps').innerHTML = recentApps.length
    ? buildAppsTable(recentApps)
    : emptyState('🎓', 'No applications yet', 'Applications submitted via the website will appear here.');

  // Recent enquiries (last 5)
  const recentEnqs = enqs.slice(0, 5);
  document.getElementById('ov-recent-enq').innerHTML = recentEnqs.length
    ? buildEnqTable(recentEnqs)
    : emptyState('✉️', 'No enquiries yet', 'Contact form submissions will appear here.');
}

/* ══════════════════════════════════════════
   APPLICATIONS
══════════════════════════════════════════ */
function renderApps() {
  let apps = getApps();
  const search = (document.getElementById('apps-search')?.value || '').toLowerCase();
  const filter = document.getElementById('apps-filter')?.value || 'all';

  if (search) {
    apps = apps.filter(a =>
      (a.personal.firstName + ' ' + a.personal.lastName).toLowerCase().includes(search) ||
      a.personal.email.toLowerCase().includes(search) ||
      (a.programme?.programme || '').toLowerCase().includes(search) ||
      a.id.toLowerCase().includes(search)
    );
  }
  if (filter !== 'all') apps = apps.filter(a => a.status === filter);

  document.getElementById('apps-count-label').textContent = `${apps.length} record${apps.length !== 1 ? 's' : ''}`;
  document.getElementById('apps-table').innerHTML = apps.length
    ? buildAppsTable(apps, true)
    : emptyState('🎓', 'No applications found', 'Try adjusting your search or filter.');
}

function buildAppsTable(apps, showActions = false) {
  return `
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          ${showActions ? '<th class="check-col"><input type="checkbox" class="row-check" id="check-all" onchange="toggleSelectAll(this)"/></th>' : ''}
          <th>ID</th>
          <th>Applicant</th>
          <th>Programme</th>
          <th>Nationality</th>
          <th>Submitted</th>
          <th>Status</th>
          ${showActions ? '<th>Action</th>' : ''}
        </tr>
      </thead>
      <tbody>
        ${apps.map(a => `
          <tr onclick="openApp('${a.id}')">
            ${showActions ? `<td class="check-col" onclick="event.stopPropagation()"><input type="checkbox" class="row-check app-check" value="${a.id}" onchange="onCheckChange()"/></td>` : ''}
            <td><span class="td-id">${a.id}</span></td>
            <td>
              <div class="td-name">${a.personal.firstName} ${a.personal.lastName}</div>
              <div style="font-size:11px;color:var(--dim)">${a.personal.email}</div>
            </td>
            <td>
              <div style="font-size:12px;color:var(--white)">${a.programme?.programme || '—'}</div>
              <div style="font-size:11px;color:var(--dim)">${a.programme?.school || ''}</div>
            </td>
            <td>${a.personal.nationality || '—'}</td>
            <td class="td-date">${fmtDate(a.submittedAt)}</td>
            <td>${statusBadge(a.status)}</td>
            ${showActions ? `<td><button class="btn-xs btn-xs-gold" onclick="event.stopPropagation();openApp('${a.id}')">View</button></td>` : ''}
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>`;
}

function openApp(id) {
  const apps = getApps();
  const app = apps.find(a => a.id === id);
  if (!app) return;
  currentAppId = id;

  document.getElementById('modal-name').textContent = `${app.personal.firstName} ${app.personal.lastName}`;
  document.getElementById('modal-meta').textContent = `${app.id} · Submitted ${fmtDateTime(app.submittedAt)}`;
  document.getElementById('modal-status').value = app.status;

  document.getElementById('modal-body').innerHTML = `
    <div class="modal-section">
      <div class="modal-section-title">Personal Information</div>
      <div class="detail-grid">
        <div class="detail-cell"><div class="k">Full Name</div><div class="v">${app.personal.firstName} ${app.personal.lastName}</div></div>
        <div class="detail-cell"><div class="k">Email</div><div class="v">${app.personal.email}</div></div>
        <div class="detail-cell"><div class="k">Phone</div><div class="v">${app.personal.phone || '—'}</div></div>
        <div class="detail-cell"><div class="k">Date of Birth</div><div class="v">${app.personal.dob || '—'}</div></div>
        <div class="detail-cell"><div class="k">Nationality</div><div class="v">${app.personal.nationality || '—'}</div></div>
        <div class="detail-cell"><div class="k">City</div><div class="v">${app.personal.city || '—'}</div></div>
        <div class="detail-cell"><div class="k">Gender</div><div class="v">${app.personal.gender || '—'}</div></div>
        <div class="detail-cell"><div class="k">Referral</div><div class="v">${app.personal.referral || '—'}</div></div>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Academic Background</div>
      <div class="detail-grid">
        <div class="detail-cell"><div class="k">Previous School</div><div class="v">${app.academic.school || '—'}</div></div>
        <div class="detail-cell"><div class="k">Qualification</div><div class="v">${app.academic.degree || '—'}</div></div>
        <div class="detail-cell"><div class="k">Grade / GPA</div><div class="v">${app.academic.grade || '—'}</div></div>
        <div class="detail-cell"><div class="k">Graduation Year</div><div class="v">${app.academic.gradYear || '—'}</div></div>
        <div class="detail-cell"><div class="k">English Proficiency</div><div class="v">${app.academic.englishProf || '—'}</div></div>
        <div class="detail-cell"><div class="k">Work Experience</div><div class="v">${app.academic.workExp || 'None stated'}</div></div>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Programme Choice</div>
      <div class="detail-grid">
        <div class="detail-cell"><div class="k">School</div><div class="v">${app.programme?.school || '—'}</div></div>
        <div class="detail-cell"><div class="k">Programme</div><div class="v">${app.programme?.programme || '—'}</div></div>
        <div class="detail-cell"><div class="k">Study Mode</div><div class="v">${app.programme?.studyMode || '—'}</div></div>
        <div class="detail-cell"><div class="k">Scholarship</div><div class="v">${app.programme?.scholarship || 'None'}</div></div>
      </div>
    </div>
    ${app.programme?.statement ? `
    <div class="modal-section">
      <div class="modal-section-title">Personal Statement</div>
      <div class="statement-box">${app.programme.statement}</div>
    </div>` : ''}
    ${app.files && app.files.length ? `
    <div class="modal-section">
      <div class="modal-section-title">Uploaded Documents</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${app.files.map(f => `<span style="background:var(--navy);border:1px solid var(--gold-line);padding:6px 14px;font-size:12px;color:var(--muted);border-radius:2px">📄 ${f}</span>`).join('')}
      </div>
    </div>` : ''}
  `;

  document.getElementById('app-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderNotes(id);
}

function closeModal(e) {
  if (e.target === document.getElementById('app-modal')) closeModalDirect();
}
function closeModalDirect() {
  document.getElementById('app-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentAppId = null;
}

function updateStatus() {
  if (!currentAppId) return;
  const apps = getApps();
  const idx = apps.findIndex(a => a.id === currentAppId);
  if (idx === -1) return;
  const newStatus = document.getElementById('modal-status').value;
  const oldStatus = apps[idx].status;
  apps[idx].status = newStatus;
  localStorage.setItem('mrd-applications', JSON.stringify(apps));
  logAction('status', `Status changed: ${apps[idx].personal.firstName} ${apps[idx].personal.lastName}`, `${oldStatus} → ${newStatus} (${currentAppId})`);
  renderApps(); renderOverview(); updateBadges();
}

function deleteApp() {
  if (!currentAppId) return;
  if (!confirm('Delete this application? This cannot be undone.')) return;
  const apps = getApps();
  const app = apps.find(a => a.id === currentAppId);
  const name = app ? `${app.personal.firstName} ${app.personal.lastName}` : currentAppId;
  localStorage.setItem('mrd-applications', JSON.stringify(apps.filter(a => a.id !== currentAppId)));
  logAction('delete', `Application deleted: ${name}`, currentAppId);
  closeModalDirect();
  renderApps(); renderOverview(); updateBadges();
}

/* ══════════════════════════════════════════
   ENQUIRIES
══════════════════════════════════════════ */
function renderEnquiries() {
  let enqs = getEnquiries();
  const search = (document.getElementById('enq-search')?.value || '').toLowerCase();
  const filter = document.getElementById('enq-filter')?.value || 'all';

  if (search) {
    enqs = enqs.filter(e =>
      e.name.toLowerCase().includes(search) ||
      e.email.toLowerCase().includes(search) ||
      (e.subject || '').toLowerCase().includes(search) ||
      (e.message || '').toLowerCase().includes(search)
    );
  }
  if (filter !== 'all') enqs = enqs.filter(e => e.status === filter);

  document.getElementById('enq-count-label').textContent = `${enqs.length} message${enqs.length !== 1 ? 's' : ''}`;
  document.getElementById('enq-table').innerHTML = enqs.length
    ? buildEnqTable(enqs, true)
    : emptyState('✉️', 'No enquiries found', 'Try adjusting your search or filter.');
}

function buildEnqTable(enqs, showActions = false) {
  return `
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>From</th>
          <th>Subject</th>
          <th>Message Preview</th>
          <th>Date</th>
          <th>Status</th>
          ${showActions ? '<th>Action</th>' : ''}
        </tr>
      </thead>
      <tbody>
        ${enqs.map(e => `
          <tr onclick="openEnq('${e.id}')">
            <td><span class="td-id">${e.id}</span></td>
            <td>
              <div class="td-name">${e.name}</div>
              <div style="font-size:11px;color:var(--dim)">${e.email}</div>
            </td>
            <td style="font-size:12px">${e.subject || '—'}</td>
            <td style="font-size:12px;color:var(--dim);max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${e.message || '—'}</td>
            <td class="td-date">${fmtDate(e.submittedAt)}</td>
            <td>${statusBadge(e.status)}</td>
            ${showActions ? `<td><button class="btn-xs btn-xs-gold" onclick="event.stopPropagation();openEnq('${e.id}')">View</button></td>` : ''}
          </tr>
        `).join('')}
      </tbody>
    </table>
  </div>`;
}

function openEnq(id) {
  const enqs = getEnquiries();
  const enq = enqs.find(e => e.id === id);
  if (!enq) return;
  currentEnqId = id;

  // Mark as read
  const idx = enqs.findIndex(e => e.id === id);
  if (enqs[idx].status === 'Unread') {
    enqs[idx].status = 'Read';
    localStorage.setItem('mrd-enquiries', JSON.stringify(enqs));
    renderEnquiries(); updateBadges();
  }

  document.getElementById('enq-modal-name').textContent = enq.name;
  document.getElementById('enq-modal-meta').textContent = `${enq.id} · ${fmtDateTime(enq.submittedAt)}`;

  document.getElementById('enq-modal-body').innerHTML = `
    <div class="modal-section">
      <div class="modal-section-title">Contact Details</div>
      <div class="detail-grid">
        <div class="detail-cell"><div class="k">Name</div><div class="v">${enq.name}</div></div>
        <div class="detail-cell"><div class="k">Email</div><div class="v"><a href="mailto:${enq.email}" style="color:var(--gold)">${enq.email}</a></div></div>
        <div class="detail-cell"><div class="k">Subject</div><div class="v">${enq.subject || '—'}</div></div>
        <div class="detail-cell"><div class="k">Received</div><div class="v">${fmtDateTime(enq.submittedAt)}</div></div>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Message</div>
      <div class="statement-box">${enq.message || '—'}</div>
    </div>
    <div class="modal-section">
      <div class="modal-section-title">Quick Reply</div>
      <a href="mailto:${enq.email}?subject=Re: ${encodeURIComponent(enq.subject || 'Your Enquiry — Meridian Education Group')}"
         style="display:inline-flex;align-items:center;gap:8px;padding:10px 20px;background:var(--gold-dim);border:1px solid var(--gold-line);color:var(--gold);font-size:12px;letter-spacing:1px;text-transform:uppercase;text-decoration:none;border-radius:2px;transition:all .25s"
         onmouseover="this.style.background='var(--gold)';this.style.color='var(--navy-deep)'"
         onmouseout="this.style.background='var(--gold-dim)';this.style.color='var(--gold)'">
        ✉ Reply via Email
      </a>
    </div>
  `;

  document.getElementById('enq-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeEnqModal(e) {
  if (e.target === document.getElementById('enq-modal')) closeEnqModalDirect();
}
function closeEnqModalDirect() {
  document.getElementById('enq-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentEnqId = null;
}

function deleteEnq() {
  if (!currentEnqId) return;
  if (!confirm('Delete this enquiry? This cannot be undone.')) return;
  const enqs = getEnquiries();
  const enq = enqs.find(e => e.id === currentEnqId);
  const name = enq ? enq.name : currentEnqId;
  localStorage.setItem('mrd-enquiries', JSON.stringify(enqs.filter(e => e.id !== currentEnqId)));
  logAction('delete', `Enquiry deleted: ${name}`, currentEnqId);
  closeEnqModalDirect();
  renderEnquiries(); renderOverview(); updateBadges();
}

/* ══════════════════════════════════════════
   SUBSCRIBERS
══════════════════════════════════════════ */
function renderSubscribers() {
  let subs = getSubscribers();
  const search = (document.getElementById('subs-search')?.value || '').toLowerCase();
  if (search) subs = subs.filter(s => s.email.toLowerCase().includes(search));

  document.getElementById('subs-count-label').textContent = `${subs.length} subscriber${subs.length !== 1 ? 's' : ''}`;
  document.getElementById('subs-table').innerHTML = subs.length
    ? `
    <div class="sub-count-bar">
      <p>Total active subscribers: <strong>${subs.length}</strong></p>
      <button class="btn-xs btn-xs-ghost" onclick="exportSubscribers()">⬇ Export CSV</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>#</th><th>Email Address</th><th>Subscribed On</th><th>Action</th></tr>
        </thead>
        <tbody>
          ${subs.map((s, i) => `
            <tr>
              <td style="color:var(--dim)">${i + 1}</td>
              <td class="td-name">${s.email}</td>
              <td class="td-date">${fmtDateTime(s.date)}</td>
              <td><button class="btn-xs btn-xs-red" onclick="deleteSub('${s.email}')">Remove</button></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`
    : emptyState('📧', 'No subscribers yet', 'Newsletter signups from the website will appear here.');
}

function deleteSub(email) {
  if (!confirm(`Remove ${email} from the list?`)) return;
  let subs = getSubscribers().filter(s => s.email !== email);
  localStorage.setItem('mrd-subscribers', JSON.stringify(subs));
  renderSubscribers(); updateBadges();
}

function exportSubscribers() {
  const subs = getSubscribers();
  if (!subs.length) { alert('No subscribers to export.'); return; }
  const csv = 'Email,Subscribed On\n' + subs.map(s => `${s.email},${fmtDateTime(s.date)}`).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'meridian-subscribers.csv';
  a.click();
}

/* ══════════════════════════════════════════
   CLEAR ALL DATA
══════════════════════════════════════════ */
function clearData(key, type) {
  const labels = { apps: 'all applications', enq: 'all enquiries', subs: 'all subscribers' };
  if (!confirm(`Are you sure you want to delete ${labels[type]}? This cannot be undone.`)) return;
  logAction('delete', `Cleared ${labels[type]}`, key);
  localStorage.removeItem(key);
  refreshAll();
}

/* ══════════════════════════════════════════
   EMPTY STATE HELPER
══════════════════════════════════════════ */
function emptyState(ico, title, msg) {
  return `
  <div class="empty-state">
    <div class="ico">${ico}</div>
    <h3>${title}</h3>
    <p>${msg}</p>
  </div>`;
}

/* ══════════════════════════════════════════
   BULK ACTIONS
══════════════════════════════════════════ */
function getSelectedIds() {
  return Array.from(document.querySelectorAll('.app-check:checked')).map(c => c.value);
}

function onCheckChange() {
  const ids = getSelectedIds();
  const bar = document.getElementById('bulk-bar');
  bar.classList.toggle('visible', ids.length > 0);
  document.getElementById('bulk-count').textContent = `${ids.length} selected`;
  // Sync select-all checkbox
  const all = document.querySelectorAll('.app-check');
  const allChk = document.getElementById('check-all');
  if (allChk) allChk.checked = all.length > 0 && ids.length === all.length;
}

function toggleSelectAll(chk) {
  document.querySelectorAll('.app-check').forEach(c => c.checked = chk.checked);
  onCheckChange();
}

function clearSelection() {
  document.querySelectorAll('.app-check').forEach(c => c.checked = false);
  const allChk = document.getElementById('check-all');
  if (allChk) allChk.checked = false;
  document.getElementById('bulk-bar').classList.remove('visible');
}

function bulkChangeStatus() {
  const ids = getSelectedIds();
  const newStatus = document.getElementById('bulk-status').value;
  if (!ids.length) { alert('No applications selected.'); return; }
  if (!newStatus) { alert('Please choose a status to apply.'); return; }
  const apps = getApps();
  ids.forEach(id => {
    const idx = apps.findIndex(a => a.id === id);
    if (idx !== -1) apps[idx].status = newStatus;
  });
  localStorage.setItem('mrd-applications', JSON.stringify(apps));
  logAction('bulk', `Bulk status change: ${ids.length} application(s) → ${newStatus}`, ids.join(', '));
  clearSelection();
  renderApps(); renderOverview(); updateBadges();
}

function bulkDelete() {
  const ids = getSelectedIds();
  if (!ids.length) { alert('No applications selected.'); return; }
  if (!confirm(`Delete ${ids.length} selected application(s)? This cannot be undone.`)) return;
  const apps = getApps().filter(a => !ids.includes(a.id));
  localStorage.setItem('mrd-applications', JSON.stringify(apps));
  logAction('bulk', `Bulk delete: ${ids.length} application(s) removed`, ids.join(', '));
  clearSelection();
  renderApps(); renderOverview(); updateBadges();
}

/* ══════════════════════════════════════════
   EXPORT APPLICATIONS CSV
══════════════════════════════════════════ */
function exportAppsCSV() {
  const apps = getApps();
  if (!apps.length) { alert('No applications to export.'); return; }
  const headers = ['ID','Status','Submitted','First Name','Last Name','Email','Phone','Nationality','City','School','Degree','Grade','Programme','Study Mode','Scholarship'];
  const rows = apps.map(a => [
    a.id, a.status, fmtDate(a.submittedAt),
    a.personal.firstName, a.personal.lastName, a.personal.email,
    a.personal.phone, a.personal.nationality, a.personal.city,
    a.academic.school, a.academic.degree, a.academic.grade,
    a.programme?.programme, a.programme?.studyMode, a.programme?.scholarship
  ].map(v => `"${(v || '').toString().replace(/"/g, '""')}"`));
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `meridian-applications-${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  logAction('export', `Applications exported to CSV`, `${apps.length} records`);
}

/* ══════════════════════════════════════════
   NOTES
══════════════════════════════════════════ */
function getNotes(appId) {
  const all = JSON.parse(localStorage.getItem('mrd-notes') || '{}');
  return all[appId] || [];
}

function saveNotes(appId, notes) {
  const all = JSON.parse(localStorage.getItem('mrd-notes') || '{}');
  all[appId] = notes;
  localStorage.setItem('mrd-notes', JSON.stringify(all));
}

function renderNotes(appId) {
  const notes = getNotes(appId);
  const list = document.getElementById('notes-list');
  if (!list) return;
  list.innerHTML = notes.length
    ? notes.map((n, i) => `
        <div class="note-item">
          <div>
            <div class="note-item-text">${n.text}</div>
            <div class="note-item-meta">${fmtDateTime(n.time)}</div>
          </div>
          <button class="note-delete" onclick="deleteNote('${appId}',${i})" title="Delete note">✕</button>
        </div>`).join('')
    : '<div class="notes-empty">No notes yet. Add one below.</div>';
}

function addNote() {
  if (!currentAppId) return;
  const input = document.getElementById('note-input');
  const text = input.value.trim();
  if (!text) return;
  const notes = getNotes(currentAppId);
  notes.unshift({ text, time: new Date().toISOString() });
  saveNotes(currentAppId, notes);
  input.value = '';
  renderNotes(currentAppId);
  const apps = getApps();
  const app = apps.find(a => a.id === currentAppId);
  const name = app ? `${app.personal.firstName} ${app.personal.lastName}` : currentAppId;
  logAction('note', `Note added to ${name}`, text.slice(0, 60) + (text.length > 60 ? '…' : ''));
}

function deleteNote(appId, idx) {
  const notes = getNotes(appId);
  notes.splice(idx, 1);
  saveNotes(appId, notes);
  renderNotes(appId);
}

// Enter key on note input
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.activeElement?.id === 'note-input') addNote();
});

/* ══════════════════════════════════════════
   ANALYTICS
══════════════════════════════════════════ */
const chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

const CHART_COLORS = ['#C9A84C','#2980B9','#27AE60','#E74C3C','#8E44AD','#F39C12','#1ABC9C','#E67E22'];
const CHART_DEFAULTS = {
  color: 'rgba(255,255,255,0.6)',
  plugins: { legend: { labels: { color: 'rgba(255,255,255,0.6)', font: { family: 'DM Sans', size: 11 }, boxWidth: 12 } } },
  scales: {}
};

function makeBarScales() {
  return {
    x: { ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
    y: { ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true }
  };
}

function renderAnalytics() {
  const apps = getApps();
  const enqs = getEnquiries();
  const subs = getSubscribers();

  // ── Strip stats ──
  const offered = apps.filter(a => a.status === 'Offered').length;
  const convRate = apps.length ? Math.round((offered / apps.length) * 100) : 0;
  document.getElementById('analytics-strip').innerHTML = `
    <div class="a-stat"><div class="a-stat-val">${apps.length}</div><div class="a-stat-lbl">Total Applications</div></div>
    <div class="a-stat"><div class="a-stat-val">${apps.filter(a=>a.status==='Pending').length}</div><div class="a-stat-lbl">Pending</div></div>
    <div class="a-stat"><div class="a-stat-val">${offered}</div><div class="a-stat-lbl">Offers Made</div></div>
    <div class="a-stat"><div class="a-stat-val">${convRate}%</div><div class="a-stat-lbl">Offer Rate</div></div>
    <div class="a-stat"><div class="a-stat-val">${enqs.filter(e=>e.status==='Unread').length}</div><div class="a-stat-lbl">Unread Enquiries</div></div>
  `;

  // ── Chart 1: Status breakdown (doughnut) ──
  const statusCounts = {};
  apps.forEach(a => { statusCounts[a.status] = (statusCounts[a.status] || 0) + 1; });
  destroyChart('chart-status');
  chartInstances['chart-status'] = new Chart(document.getElementById('chart-status'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{ data: Object.values(statusCounts), backgroundColor: CHART_COLORS, borderWidth: 0 }]
    },
    options: { ...CHART_DEFAULTS, cutout: '65%', plugins: { ...CHART_DEFAULTS.plugins } }
  });

  // ── Chart 2: Applications by school (bar) ──
  const schoolCounts = {};
  apps.forEach(a => {
    const s = (a.programme?.school || 'Unknown').replace('Meridian ', '').replace(' School', '').replace(' Institute', '').replace(' College', '');
    schoolCounts[s] = (schoolCounts[s] || 0) + 1;
  });
  destroyChart('chart-school');
  chartInstances['chart-school'] = new Chart(document.getElementById('chart-school'), {
    type: 'bar',
    data: {
      labels: Object.keys(schoolCounts),
      datasets: [{ label: 'Applications', data: Object.values(schoolCounts), backgroundColor: 'rgba(201,168,76,0.7)', borderColor: '#C9A84C', borderWidth: 1, borderRadius: 3 }]
    },
    options: { ...CHART_DEFAULTS, plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } }, scales: makeBarScales() }
  });

  // ── Chart 3: Top nationalities (horizontal bar) ──
  const natCounts = {};
  apps.forEach(a => { const n = a.personal.nationality || 'Unknown'; natCounts[n] = (natCounts[n] || 0) + 1; });
  const sortedNat = Object.entries(natCounts).sort((a,b) => b[1]-a[1]).slice(0,8);
  destroyChart('chart-nationality');
  chartInstances['chart-nationality'] = new Chart(document.getElementById('chart-nationality'), {
    type: 'bar',
    data: {
      labels: sortedNat.map(n => n[0]),
      datasets: [{ label: 'Applicants', data: sortedNat.map(n => n[1]), backgroundColor: CHART_COLORS, borderWidth: 0, borderRadius: 3 }]
    },
    options: {
      ...CHART_DEFAULTS, indexAxis: 'y',
      plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } },
      scales: makeBarScales()
    }
  });

  // ── Chart 4: Scholarship interest (pie) ──
  const skCounts = {};
  apps.forEach(a => {
    const sk = a.programme?.scholarship || 'None';
    const label = sk === 'Not applying for scholarship' || !sk ? 'No Scholarship' : sk;
    skCounts[label] = (skCounts[label] || 0) + 1;
  });
  destroyChart('chart-scholarship');
  chartInstances['chart-scholarship'] = new Chart(document.getElementById('chart-scholarship'), {
    type: 'pie',
    data: {
      labels: Object.keys(skCounts),
      datasets: [{ data: Object.values(skCounts), backgroundColor: CHART_COLORS, borderWidth: 0 }]
    },
    options: { ...CHART_DEFAULTS }
  });

  // ── Chart 5: Submissions timeline (last 14 days) ──
  const days = [];
  const dayCounts = {};
  for (let i = 13; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push(key); dayCounts[key] = 0;
  }
  apps.forEach(a => {
    const key = (a.submittedAt || '').slice(0, 10);
    if (dayCounts[key] !== undefined) dayCounts[key]++;
  });
  destroyChart('chart-timeline');
  chartInstances['chart-timeline'] = new Chart(document.getElementById('chart-timeline'), {
    type: 'line',
    data: {
      labels: days.map(d => { const dt = new Date(d); return dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }); }),
      datasets: [{
        label: 'Submissions', data: days.map(d => dayCounts[d]),
        borderColor: '#C9A84C', backgroundColor: 'rgba(201,168,76,0.1)',
        borderWidth: 2, pointBackgroundColor: '#C9A84C', pointRadius: 4,
        tension: 0.4, fill: true
      }]
    },
    options: { ...CHART_DEFAULTS, plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } }, scales: makeBarScales() }
  });
}

/* ══════════════════════════════════════════
   ACTIVITY LOG
══════════════════════════════════════════ */
function renderLog() {
  let logs = getLogs();
  const search = (document.getElementById('log-search')?.value || '').toLowerCase();
  const filter = document.getElementById('log-filter')?.value || 'all';

  if (search) logs = logs.filter(l => l.title.toLowerCase().includes(search) || (l.detail || '').toLowerCase().includes(search));
  if (filter !== 'all') logs = logs.filter(l => l.type === filter);

  const iconMap = { status: '🔄', delete: '🗑', bulk: '⚡', note: '📝', login: '🔐', export: '⬇' };
  const colorMap = { status: 'status', delete: 'delete', bulk: 'bulk', note: 'note', login: 'login', export: 'status' };

  document.getElementById('log-table').innerHTML = logs.length
    ? `<div class="log-wrap">
        ${logs.map(l => `
          <div class="log-item">
            <div class="log-icon ${colorMap[l.type] || 'login'}">${iconMap[l.type] || '•'}</div>
            <div class="log-text">
              <strong>${l.title}</strong>
              ${l.detail ? `<p>${l.detail}</p>` : ''}
            </div>
            <div class="log-time">${fmtDateTime(l.time)}</div>
          </div>`).join('')}
      </div>`
    : emptyState('🕐', 'No activity yet', 'Admin actions will be recorded here automatically.');
}

function clearLog() {
  if (!confirm('Clear the entire activity log?')) return;
  localStorage.removeItem('mrd-activity-log');
  renderLog(); updateBadges();
}

function exportLog() {
  const logs = getLogs();
  if (!logs.length) { alert('No log entries to export.'); return; }
  const csv = 'Time,Type,Action,Detail\n' + logs.map(l =>
    `"${fmtDateTime(l.time)}","${l.type}","${l.title.replace(/"/g,'""')}","${(l.detail||'').replace(/"/g,'""')}"`
  ).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `meridian-activity-log-${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
}

/* ══════════════════════════════════════════
   CLOSE MODALS ON ESC
══════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModalDirect();
    closeEnqModalDirect();
  }
});
