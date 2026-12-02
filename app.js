'use strict';

(() => {
  const STORAGE_KEYS = { donors: 'lifelink.demo.donors.v1', requests: 'lifelink.demo.requests.v1' };
  const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const today = new Date();
  const dateISO = (date) => {
    const d = new Date(date);
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };
  const daysFromToday = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return dateISO(d);
  };
  const daysAgo = (days) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return dateISO(d);
  };

  const sampleDonors = [
    { id: 'demo-d01', name: 'Ahmed Raza', blood: 'O-', city: 'Rawalpindi', phone: '03XX-XXX-1001', age: 27, lastDonation: daysAgo(150), contactTime: 'Evening', available: true, isDemo: true },
    { id: 'demo-d02', name: 'Ayesha Khan', blood: 'A+', city: 'Islamabad', phone: '03XX-XXX-1002', age: 24, lastDonation: daysAgo(210), contactTime: 'Afternoon', available: true, isDemo: true },
    { id: 'demo-d03', name: 'Hamza Ali', blood: 'B+', city: 'Islamabad', phone: '03XX-XXX-1003', age: 29, lastDonation: daysAgo(95), contactTime: 'Anytime', available: true, isDemo: true },
    { id: 'demo-d04', name: 'Fatima Noor', blood: 'AB+', city: 'Rawalpindi', phone: '03XX-XXX-1004', age: 26, lastDonation: daysAgo(300), contactTime: 'Morning', available: false, isDemo: true },
    { id: 'demo-d05', name: 'Bilal Ahmed', blood: 'O+', city: 'Islamabad', phone: '03XX-XXX-1005', age: 31, lastDonation: daysAgo(125), contactTime: 'Evening', available: true, isDemo: true },
    { id: 'demo-d06', name: 'Sara Iqbal', blood: 'A-', city: 'Wah Cantt', phone: '03XX-XXX-1006', age: 23, lastDonation: daysAgo(400), contactTime: 'Afternoon', available: true, isDemo: true },
    { id: 'demo-d07', name: 'Usman Tariq', blood: 'B-', city: 'Rawalpindi', phone: '03XX-XXX-1007', age: 33, lastDonation: daysAgo(70), contactTime: 'Anytime', available: false, isDemo: true },
    { id: 'demo-d08', name: 'Maryam Shah', blood: 'AB-', city: 'Islamabad', phone: '03XX-XXX-1008', age: 28, lastDonation: daysAgo(185), contactTime: 'Morning', available: true, isDemo: true }
  ];

  const sampleRequests = [
    { id: 'demo-r01', patient: 'Family of M. A.', blood: 'O-', city: 'Rawalpindi', hospital: 'Holy Family Hospital', units: 2, neededBy: daysFromToday(1), urgency: 'critical', phone: '03XX-XXX-2001', notes: 'Sample request for classroom demonstration.', status: 'open', isDemo: true, createdAt: daysAgo(0) },
    { id: 'demo-r02', patient: 'A. Rehman', blood: 'A+', city: 'Islamabad', hospital: 'PIMS Hospital', units: 1, neededBy: daysFromToday(2), urgency: 'urgent', phone: '03XX-XXX-2002', notes: 'Sample request for classroom demonstration.', status: 'open', isDemo: true, createdAt: daysAgo(1) },
    { id: 'demo-r03', patient: 'S. Malik', blood: 'B+', city: 'Rawalpindi', hospital: 'Benazir Bhutto Hospital', units: 1, neededBy: daysFromToday(4), urgency: 'normal', phone: '03XX-XXX-2003', notes: 'Sample request for classroom demonstration.', status: 'open', isDemo: true, createdAt: daysAgo(2) },
    { id: 'demo-r04', patient: 'H. Khan', blood: 'O+', city: 'Islamabad', hospital: 'Shifa International', units: 2, neededBy: daysAgo(1), urgency: 'normal', phone: '03XX-XXX-2004', notes: 'Sample request marked fulfilled.', status: 'fulfilled', isDemo: true, createdAt: daysAgo(8) },
    { id: 'demo-r05', patient: 'N. Ali', blood: 'AB-', city: 'Wah Cantt', hospital: 'THQ Hospital', units: 1, neededBy: daysAgo(3), urgency: 'urgent', phone: '03XX-XXX-2005', notes: 'Sample request marked fulfilled.', status: 'fulfilled', isDemo: true, createdAt: daysAgo(10) },
    { id: 'demo-r06', patient: 'F. Noor', blood: 'A-', city: 'Rawalpindi', hospital: 'District Headquarters Hospital', units: 1, neededBy: daysAgo(5), urgency: 'normal', phone: '03XX-XXX-2006', notes: 'Sample request marked fulfilled.', status: 'fulfilled', isDemo: true, createdAt: daysAgo(12) }
  ];

  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    'plus-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 10h8M8 14h8M8 18h4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    'heart-fill': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" fill="currentColor"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    alert: '<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    'check-circle': '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m9 11 3 3L22 4"/>',
    sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',
    'search-x': '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5M8.5 8.5l4.5 4.5m0-4.5-4.5 4.5"/>',
    'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M19 8v6M16 11h6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',
    'clipboard-check': '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 12l2.5 2.5L16 9"/>',
    'alert-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'heart-pulse': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/><path d="M3 12h5l2-3 3 6 2-3h6"/>',
    'clipboard-list': '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 10h2m2 0h4M8 14h2m2 0h4M8 18h2m2 0h3"/>',
    'mouse-pointer': '<path d="m5 3 14 10-7 1-3 7L5 3Z"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    'shield-check': '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.6 1.3c-.9 1.2-2.2 1.4-2.2 3M12 17h.01"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    'map-pin': '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
    'shield-alert': '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M12 8v5M12 16h.01"/>'
  };

  const iconMarkup = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name] || icons.info}</svg>`;
  const renderIcons = (root = document) => {
    root.querySelectorAll('[data-icon]').forEach((element) => {
      const name = element.dataset.icon;
      element.innerHTML = iconMarkup(name);
    });
  };

  const readStorage = (key, fallback) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (error) {
      return fallback;
    }
  };
  const state = {
    donors: readStorage(STORAGE_KEYS.donors, sampleDonors),
    requests: readStorage(STORAGE_KEYS.requests, sampleRequests),
    activePage: 'dashboard',
    lastFocused: null
  };
  // If storage is empty on first launch, seed the demo records for a useful first run.
  try {
    if (!localStorage.getItem(STORAGE_KEYS.donors)) localStorage.setItem(STORAGE_KEYS.donors, JSON.stringify(sampleDonors));
    if (!localStorage.getItem(STORAGE_KEYS.requests)) localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(sampleRequests));
  } catch (error) {
    // The app remains usable in memory if browser storage is disabled.
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const initials = (name) => String(name || 'D').trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
  const prettyDate = (date) => {
    if (!date) return 'Not provided';
    const parsed = new Date(`${date}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return 'Not provided';
    return parsed.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const saveData = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.donors, JSON.stringify(state.donors));
      localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(state.requests));
    } catch (error) {
      showToast('Browser storage is unavailable. Changes may not persist after refresh.', 'error');
    }
  };

  const toastRegion = $('#toastRegion');
  let toastTimer;
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast${type === 'error' ? ' error' : ''}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
    toast.innerHTML = `${iconMarkup(type === 'error' ? 'alert-circle' : 'check-circle')}<span>${escapeHTML(message)}</span>`;
    toastRegion.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3600);
  }

  function updateStats() {
    const available = state.donors.filter((donor) => donor.available).length;
    const urgent = state.requests.filter((request) => request.status === 'open' && ['urgent', 'critical'].includes(request.urgency)).length;
    const fulfilled = state.requests.filter((request) => request.status === 'fulfilled').length;
    $('#statDonors').textContent = String(state.donors.length).padStart(2, '0');
    $('#statAvailable').textContent = String(available).padStart(2, '0');
    $('#statUrgent').textContent = String(urgent).padStart(2, '0');
    $('#statFulfilled').textContent = String(fulfilled).padStart(2, '0');
    $('#donorNavCount').textContent = String(state.donors.length).padStart(2, '0');
  }

  function showPage(page) {
    const pageExists = $(`#page-${page}`);
    if (!pageExists) return;
    state.activePage = page;
    $$('.page-section').forEach((section) => { section.hidden = section.id !== `page-${page}`; });
    $$('.nav-link').forEach((link) => {
      const active = link.dataset.page === page;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    $('#topbarTitle').textContent = pageExists.dataset.title || 'LifeLink';
    $('#mainContent').focus({ preventScroll: true });
    closeMobileNav();
    if (page === 'dashboard') renderDashboard();
    if (page === 'donors') renderDonors();
    if (page === 'requests') renderRequests();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function closeMobileNav() {
    $('#sidebar').classList.remove('open');
    $('#mobileBackdrop').hidden = true;
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    $('#menuToggle').setAttribute('aria-label', 'Open navigation');
  }

  function openModal({ title, content, icon = 'info', actions = '<button class="btn btn-primary" type="button" data-action="close-modal">Got it</button>' }) {
    state.lastFocused = document.activeElement;
    $('#modalIcon').innerHTML = iconMarkup(icon);
    $('#modalBody').innerHTML = content;
    $('#modalActions').innerHTML = actions;
    $('#modalBackdrop').hidden = false;
    const modal = $('.modal');
    modal.setAttribute('aria-label', title);
    $('.modal-close').focus();
  }

  function closeModal() {
    $('#modalBackdrop').hidden = true;
    $('#modalBody').innerHTML = '';
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') state.lastFocused.focus();
  }

  function openGuidelines() {
    openModal({
      title: 'Safety information', icon: 'shield-check',
      content: `<h2 id="modalTitle">Safety comes first.</h2><p id="modalDescription">LifeLink is a classroom prototype that demonstrates user interaction. It does not verify donor identities, blood types, medical eligibility, or requests.</p><div class="modal-note"><strong>For real situations:</strong><br>Contact the treating hospital or a licensed blood bank directly. Qualified professionals must assess donor eligibility and confirm all blood compatibility before a donation or transfusion.</div><p style="margin-top:12px">This demo uses fictional seed profiles. Any information you add is saved only in this browser. Do not enter real patient or donor data.</p>`
    });
  }

  function openWelcome() {
    openModal({
      title: 'Welcome to LifeLink', icon: 'heart',
      content: `<h2 id="modalTitle">Welcome to LifeLink</h2><p id="modalDescription">A blood donation network built for the HCI semester project. Explore the website, or download the full project report to read how it was designed and tested.</p><div class="modal-note"><strong>Project report</strong><br>Available as a PDF, or as an editable Word file.</div>`,
      actions: '<a class="btn btn-primary welcome-download" href="docs/Project_Report.pdf" download="LifeLink_Project_Report.pdf"><span data-icon="download"></span> Download report (PDF)</a><a class="btn btn-secondary welcome-download" href="docs/Project_Report.docx" download="LifeLink_Project_Report.docx">Word</a>'
    });
    renderIcons();
  }

  function contactDonor(id) {
    const donor = state.donors.find((item) => item.id === id);
    if (!donor) return;
    const phone = escapeHTML(donor.phone || 'No phone provided');
    const typeLabel = donor.isDemo ? 'This is a fictional sample donor profile.' : 'This contact was entered locally during the demo.';
    openModal({
      title: `Contact ${donor.name}`, icon: 'phone',
      content: `<h2 id="modalTitle">Contact ${escapeHTML(donor.name)}</h2><p id="modalDescription">${escapeHTML(donor.blood)} donor profile · ${escapeHTML(donor.city)}</p><div class="contact-number">${phone}</div><div class="modal-note">${typeLabel} Do not use sample contacts for real medical coordination. Confirm all details through a qualified blood bank.</div>`,
      actions: '<button class="btn btn-secondary" type="button" data-action="copy-contact">Copy number</button><button class="btn btn-primary" type="button" data-action="close-modal">Close</button>'
    });
    $('#modalActions [data-action="copy-contact"]').dataset.phone = donor.phone || '';
  }

  function renderDashboard() {
    updateStats();
    const recent = state.requests.filter((request) => request.status === 'open').slice().sort((a, b) => String(a.neededBy).localeCompare(String(b.neededBy))).slice(0, 3);
    $('#recentRequests').innerHTML = recent.length ? recent.map((request) => `
      <div class="recent-row">
        <div class="blood-chip">${escapeHTML(request.blood)}</div>
        <div class="recent-main"><strong>${escapeHTML(request.hospital)}</strong><small>${escapeHTML(request.city)} · ${escapeHTML(request.units)} ${request.units === 1 ? 'unit' : 'units'} · by ${escapeHTML(prettyDate(request.neededBy))}</small></div>
        <span class="priority-pill priority-${escapeHTML(request.urgency)}">${escapeHTML(request.urgency)}</span>
      </div>`).join('') : '<div class="empty-state"><h3>No open requests</h3><p>There are no open demo requests at the moment.</p></div>';
    renderIcons($('#recentRequests'));
  }

  function donorCard(donor) {
    const donationLabel = donor.lastDonation ? prettyDate(donor.lastDonation) : 'Not donated yet';
    return `<article class="donor-card">
      <div class="donor-card-top"><div class="donor-avatar">${escapeHTML(initials(donor.name))}</div><div class="donor-info"><strong>${escapeHTML(donor.name)}</strong><small><span data-icon="map-pin"></span>${escapeHTML(donor.city)}</small></div><span class="donor-status ${donor.available ? '' : 'offline'}">${donor.available ? 'Available' : 'Unavailable'}</span></div>
      <div class="donor-meta"><div><span>Blood group</span><strong>${escapeHTML(donor.blood)}</strong></div><div><span>Last donation</span><strong>${escapeHTML(donationLabel)}</strong></div></div>
      <div class="donor-card-footer"><span class="donor-demo-note">${donor.isDemo ? 'Sample profile' : 'Local profile'}</span><button class="small-contact" type="button" data-action="view-contact" data-id="${escapeHTML(donor.id)}"><span data-icon="phone"></span> View contact</button></div>
    </article>`;
  }

  function renderDonors() {
    const query = ($('#donorSearch').value || '').trim().toLowerCase();
    const blood = $('#bloodFilter').value;
    const city = $('#cityFilter').value;
    const availability = $('#availabilityFilter').value;
    const filtered = state.donors.filter((donor) => {
      const matchesQuery = !query || `${donor.name} ${donor.city} ${donor.blood}`.toLowerCase().includes(query);
      const matchesBlood = blood === 'all' || donor.blood === blood;
      const matchesCity = city === 'all' || donor.city === city;
      const matchesAvailability = availability === 'all' || (availability === 'available' ? donor.available : !donor.available);
      return matchesQuery && matchesBlood && matchesCity && matchesAvailability;
    });
    $('#donorResultCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'profile' : 'profiles'} found`;
    $('#donorGrid').innerHTML = filtered.map(donorCard).join('');
    $('#donorEmpty').hidden = filtered.length !== 0;
    $('#donorGrid').hidden = filtered.length === 0;
    renderIcons($('#donorGrid'));
    updateStats();
  }

  function resetDonorFilters() {
    $('#donorSearch').value = '';
    $('#bloodFilter').value = 'all';
    $('#cityFilter').value = 'all';
    $('#availabilityFilter').value = 'all';
    renderDonors();
  }

  function renderRequestSummary() {
    const open = state.requests.filter((request) => request.status === 'open').length;
    const urgent = state.requests.filter((request) => request.status === 'open' && ['urgent', 'critical'].includes(request.urgency)).length;
    const fulfilled = state.requests.filter((request) => request.status === 'fulfilled').length;
    $('#requestSummary').innerHTML = `
      <div class="summary-tile"><span data-icon="clipboard-list"></span><div><strong>${open}</strong><small>Open requests</small></div></div>
      <div class="summary-tile"><span data-icon="alert-circle"></span><div><strong>${urgent}</strong><small>Urgent / critical</small></div></div>
      <div class="summary-tile"><span data-icon="check-circle"></span><div><strong>${fulfilled}</strong><small>Marked fulfilled</small></div></div>`;
    renderIcons($('#requestSummary'));
  }

  function requestCard(request) {
    const fulfilled = request.status === 'fulfilled';
    const priority = request.urgency === 'critical' ? 'Critical' : request.urgency === 'urgent' ? 'Urgent' : 'Standard';
    return `<article class="request-card ${fulfilled ? 'is-fulfilled' : ''}">
      <div class="request-content"><div class="request-blood">${escapeHTML(request.blood)}</div><div class="request-topline"><h3>${escapeHTML(request.hospital)}</h3><span class="priority-pill priority-${escapeHTML(request.urgency)}">${priority}</span><span class="status-chip ${fulfilled ? 'status-fulfilled' : 'status-open'}">${fulfilled ? 'Fulfilled' : 'Open'}</span></div><p>${escapeHTML(request.patient)} · ${escapeHTML(request.city)}</p><div class="request-details"><span><span data-icon="map-pin"></span>${escapeHTML(request.city)}</span><span><span data-icon="calendar"></span>Needed by ${escapeHTML(prettyDate(request.neededBy))}</span><span><span data-icon="users"></span>${escapeHTML(request.units)} ${request.units === 1 ? 'unit' : 'units'}</span><span><span data-icon="phone"></span>${escapeHTML(request.phone)}</span></div></div>
      <div class="request-actions"><span class="request-contact">${request.isDemo ? 'Sample request' : 'Local request'}</span><div class="request-action-row">${fulfilled ? '' : `<button class="fulfill-button" type="button" data-action="fulfill-request" data-id="${escapeHTML(request.id)}">Mark fulfilled</button>`}<button type="button" data-action="request-contact" data-id="${escapeHTML(request.id)}">Contact</button>${request.isDemo ? '' : `<button class="delete-button" type="button" data-action="delete-request" data-id="${escapeHTML(request.id)}" aria-label="Delete request">Delete</button>`}</div></div>
    </article>`;
  }

  function renderRequests() {
    renderRequestSummary();
    const blood = $('#requestBloodFilter').value;
    const city = $('#requestCityFilter').value;
    const urgency = $('#requestUrgencyFilter').value;
    const status = $('#requestStatusFilter').value;
    const filtered = state.requests.filter((request) => (blood === 'all' || request.blood === blood)
      && (city === 'all' || request.city === city)
      && (urgency === 'all' || request.urgency === urgency)
      && (status === 'all' || request.status === status));
    $('#requestList').innerHTML = filtered.length ? filtered.map(requestCard).join('') : '';
    $('#requestEmpty').hidden = filtered.length !== 0;
    $('#requestList').hidden = filtered.length === 0;
    renderIcons($('#requestList'));
    updateStats();
  }

  function resetRequestFilters() {
    $('#requestBloodFilter').value = 'all';
    $('#requestCityFilter').value = 'all';
    $('#requestUrgencyFilter').value = 'all';
    $('#requestStatusFilter').value = 'open';
    renderRequests();
  }

  function formValues(form) {
    return Object.fromEntries(new FormData(form).entries());
  }

  function validateForm(form) {
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    const phoneInput = form.querySelector('input[name="phone"]');
    const phone = phoneInput ? phoneInput.value.trim() : '';
    if (phone && !/^[0-9+()\-\s]{10,20}$/.test(phone)) {
      phoneInput.setCustomValidity('Enter a phone number using 10 to 20 digits or phone symbols.');
      phoneInput.reportValidity();
      phoneInput.setCustomValidity('');
      return false;
    }
    return true;
  }

  $('#donorForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validateForm(form)) return;
    const values = formValues(form);
    const donor = {
      id: `local-d-${Date.now()}`,
      name: values.name.trim(), blood: values.blood, city: values.city,
      phone: values.phone.trim(), age: Number(values.age), lastDonation: values.lastDonation || '',
      contactTime: values.contactTime || 'Anytime', available: form.elements.available.checked,
      isDemo: false
    };
    state.donors.unshift(donor);
    saveData();
    form.reset();
    $('#lastDonationDate').max = dateISO(new Date());
    updateStats();
    showToast('Your donor profile has been added to this browser.');
    showPage('donors');
    $('#donorSearch').value = donor.name;
    renderDonors();
  });

  $('#requestForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validateForm(form)) return;
    const values = formValues(form);
    const request = {
      id: `local-r-${Date.now()}`,
      patient: values.patient.trim(), blood: values.blood, city: values.city,
      hospital: values.hospital.trim(), units: Number(values.units), neededBy: values.neededBy,
      urgency: values.urgency, phone: values.phone.trim(), notes: (values.notes || '').trim(),
      status: 'open', isDemo: false, createdAt: dateISO(new Date())
    };
    state.requests.unshift(request);
    saveData();
    form.reset();
    $('#neededByDate').min = dateISO(new Date());
    $('#neededByDate').value = daysFromToday(1);
    updateStats();
    showToast('Your blood request has been added to the community board.');
    showPage('requests');
    $('#requestStatusFilter').value = 'all';
    renderRequests();
  });

  document.addEventListener('click', (event) => {
    const pageControl = event.target.closest('[data-page]');
    if (pageControl) {
      event.preventDefault();
      showPage(pageControl.dataset.page);
      return;
    }
    const action = event.target.closest('[data-action]');
    if (!action) return;
    const name = action.dataset.action;
    if (name === 'open-guidelines') openGuidelines();
    if (name === 'close-modal') closeModal();
    if (name === 'view-contact') contactDonor(action.dataset.id);
    if (name === 'request-contact') {
      const request = state.requests.find((item) => item.id === action.dataset.id);
      if (request) openModal({ title: 'Request contact details', icon: 'phone', content: `<h2 id="modalTitle">Contact requester</h2><p id="modalDescription">${escapeHTML(request.hospital)} · ${escapeHTML(request.city)}</p><div class="contact-number">${escapeHTML(request.phone)}</div><div class="modal-note">${request.isDemo ? 'This is a fictional sample contact.' : 'This contact was entered locally during the demo.'} Confirm every request with the treating hospital. Do not use the prototype for emergency coordination.</div>`, actions: '<button class="btn btn-secondary" type="button" data-action="copy-contact">Copy number</button><button class="btn btn-primary" type="button" data-action="close-modal">Close</button>' });
      if (request) $('#modalActions [data-action="copy-contact"]').dataset.phone = request.phone;
    }
    if (name === 'copy-contact') {
      const number = action.dataset.phone || '';
      if (!number) { showToast('No phone number is available.', 'error'); return; }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(number).then(() => showToast('Phone number copied.')).catch(() => showToast('Copy was blocked by the browser.', 'error'));
      } else {
        const temporary = document.createElement('textarea');
        temporary.value = number;
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        temporary.select();
        try { document.execCommand('copy'); showToast('Phone number copied.'); } catch (error) { showToast('Copy was blocked by the browser.', 'error'); }
        temporary.remove();
      }
    }
    if (name === 'fulfill-request') {
      const request = state.requests.find((item) => item.id === action.dataset.id);
      if (request && request.status === 'open') {
        request.status = 'fulfilled';
        saveData();
        renderRequests();
        showToast('Request marked as fulfilled in this demo.');
      }
    }
    if (name === 'delete-request') {
      const request = state.requests.find((item) => item.id === action.dataset.id);
      if (request && window.confirm('Delete this locally-created demo request?')) {
        state.requests = state.requests.filter((item) => item.id !== request.id);
        saveData();
        renderRequests();
        showToast('Local request deleted.');
      }
    }
  });

  $('#donorSearch').addEventListener('input', renderDonors);
  ['bloodFilter', 'cityFilter', 'availabilityFilter'].forEach((id) => $(`#${id}`).addEventListener('change', renderDonors));
  $('#clearDonorFilters').addEventListener('click', resetDonorFilters);
  $('#emptyClearDonorFilters').addEventListener('click', resetDonorFilters);
  ['requestBloodFilter', 'requestCityFilter', 'requestUrgencyFilter', 'requestStatusFilter'].forEach((id) => $(`#${id}`).addEventListener('change', renderRequests));
  $('#clearRequestFilters').addEventListener('click', resetRequestFilters);
  $('#emptyClearRequestFilters').addEventListener('click', resetRequestFilters);

  $('#menuToggle').addEventListener('click', () => {
    const isOpen = $('#sidebar').classList.toggle('open');
    $('#mobileBackdrop').hidden = !isOpen;
    $('#menuToggle').setAttribute('aria-expanded', String(isOpen));
    $('#menuToggle').setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  $('#mobileBackdrop').addEventListener('click', closeMobileNav);
  $('#modalBackdrop').addEventListener('click', (event) => { if (event.target === $('#modalBackdrop')) closeModal(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!$('#modalBackdrop').hidden) closeModal();
      else closeMobileNav();
    }
    if (event.key === 'Tab' && !$('#modalBackdrop').hidden) {
      const focusable = $$('.modal button:not([disabled]), .modal a[href], .modal input:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Date controls prevent accidental selection of past dates.
  $('#lastDonationDate').max = dateISO(today);
  $('#neededByDate').min = dateISO(today);
  $('#neededByDate').value = daysFromToday(1);
  renderIcons();
  updateStats();
  renderDashboard();

  // Welcome popup: appears as soon as the page has finished loading.
  if (document.readyState === 'complete') openWelcome();
  else window.addEventListener('load', openWelcome);
})();
