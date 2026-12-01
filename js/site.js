// =========================================================================
// 🚀 Hundred Security — মূল ফ্রন্টএন্ড রেন্ডারিং ইঞ্জিন
// =========================================================================

let currentBannerIndex = 0;
let bannerTimer = null;
let revealObserver = null;

document.addEventListener('DOMContentLoaded', () => {
  applySectionOrderAndVisibility();
  initContent();
  renderCategories();
  renderServices('all');
  renderBanners();
  initPixel();
  initScrollReveals();
});

function getActiveContent() {
  const saved = localStorage.getItem('hundred_site_content');
  return saved ? JSON.parse(saved) : SITE_CONTENT;
}

function getActiveMedia() {
  const saved = localStorage.getItem('hundred_site_media');
  return saved ? JSON.parse(saved) : SITE_MEDIA;
}

function applySectionOrderAndVisibility() {
  const wrapper = document.getElementById('main-sections-wrapper');
  const savedOrder = JSON.parse(localStorage.getItem('hundred_section_order') || 'null');
  const savedVis = JSON.parse(localStorage.getItem('hundred_section_vis') || '{}');

  if (savedOrder && wrapper) {
    savedOrder.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) wrapper.appendChild(el);
    });
  }

  Object.keys(savedVis).forEach(secId => {
    const el = document.getElementById(secId);
    if (el) {
      if (savedVis[secId] === false) el.classList.add('hidden');
      else el.classList.remove('hidden');
    }
  });
}

function initContent() {
  const c = getActiveContent();
  const m = getActiveMedia();

  // Topbar
  document.getElementById('topbarText').innerText = c.topbar.text;
  document.getElementById('topbarBtn').innerText = c.topbar.btnText;

  // Navbar Brand
  document.getElementById('brandLogoMark').innerHTML = m.logoSvg || '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#d4a72c" stroke-width="1.8"><path d="M12 2 20 5v6c0 5.2-3.4 8.8-8 10.7C7.4 19.8 4 16.2 4 11V5l8-3Z"/></svg>';
  document.getElementById('brandNameText').innerText = c.brandName;
  document.getElementById('footBrandName').innerHTML = `${m.logoSvg || ''} ${c.brandName}`;

  // ডাইনামিক হেডার মেনু রেন্ডার
  const navBox = document.getElementById('mainNavLinks');
  if (navBox && c.navMenu) {
    navBox.innerHTML = c.navMenu.map((n, i) => `
      <li><a href="#${n.id}" class="${i===0?'active':''}">${n.name}</a></li>
    `).join('') + `<li><a href="javascript:void(0)" onclick="openVisitorBookingsModal()" style="color:var(--primary);font-weight:700;"><i class="fas fa-calendar-check"></i> আমার বুকিং</a></li>`;
    const mobileDrawer = document.getElementById('mobileMenuDrawer');
    if (mobileDrawer) {
      mobileDrawer.innerHTML = c.navMenu.map(n => `
        <a href="#${n.id}" onclick="closeMobileMenu()">${n.name}</a>
      `).join('') + '<a href="javascript:void(0)" onclick="closeMobileMenu(); openVisitorBookingsModal()">আমার বুকিং</a>';
    }
  }

  // Nav Contact
  document.getElementById('navPhone').innerHTML = `<i class="fas fa-phone"></i> ${c.contact.phone}`;
  document.getElementById('navPhone').href = `tel:+88${c.contact.phone}`;
  document.getElementById('navWa').href = `https://wa.me/${c.contact.whatsapp}`;

  // About & Video
  document.getElementById('aboutTag').innerText = c.about.tag;
  document.getElementById('aboutTitle').innerText = c.about.title;
  document.getElementById('aboutDesc').innerText = c.about.desc;
  document.getElementById('aboutVideoIframe').src = m.youtubeVideoUrl;
  document.getElementById('aboutFeatures').innerHTML = c.about.features.map(f => `
    <div class="cf"><span>${f.icon}</span><div><h4>${f.title}</h4><p>${f.desc}</p></div></div>
  `).join('');

  // Reviews
  document.getElementById('reviewsGrid').innerHTML = c.reviews.map(r => `
    <div class="rc"><p>"${r.text}"</p><strong>— ${r.name}, ${r.location}</strong></div>
  `).join('');

  // Contact info
  document.getElementById('infoPhone').innerText = c.contact.phone;
  document.getElementById('infoWa').innerText = c.contact.whatsapp;
  document.getElementById('infoMs').innerText = c.contact.messenger;
  document.getElementById('infoImo').innerText = c.contact.imo;
  document.getElementById('infoAddress').innerText = c.contact.address;
  document.getElementById('mapAddressText').innerText = `📍 ${c.contact.address}`;
  document.getElementById('footPhone').innerText = `ফোন: ${c.contact.phone}`;
  document.getElementById('footAddress').innerText = `ঠিকানা: ${c.contact.address}`;

  // Populate Dropdown
  const sel = document.getElementById('custService');
  sel.innerHTML = '<option value="">-- সেবা বেছে নিন --</option>' + c.services.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
}

// মাল্টি-ব্যানার রেন্ডার
function renderBanners() {
  const m = getActiveMedia();
  const track = document.getElementById('bannerSliderTrack');
  const dotsBox = document.getElementById('bannerDots');
  if (!track || !m.banners || m.banners.length === 0) return;

  track.innerHTML = m.banners.map((b, i) => `
    <div class="banner-slide">
      <img src="${b.image || 'assets/banners/banner1.jpg'}" alt="Banner ${i + 1}" onerror="this.style.display='none'"/>
    </div>
  `).join('');

  dotsBox.innerHTML = m.banners.map((_, i) => `
    <span class="bdot ${i === 0 ? 'active' : ''}" onclick="goToBannerSlide(${i})"></span>
  `).join('');

  clearInterval(bannerTimer);
  if (m.banners.length > 1) {
    bannerTimer = setInterval(() => slideBannerManual(1), 3500);
  }
}

function slideBannerManual(dir) {
  const m = getActiveMedia();
  if (!m.banners || m.banners.length <= 1) return;
  currentBannerIndex = (currentBannerIndex + dir + m.banners.length) % m.banners.length;
  updateBannerTrack();
}

function goToBannerSlide(idx) {
  currentBannerIndex = idx;
  updateBannerTrack();
}

function updateBannerTrack() {
  const track = document.getElementById('bannerSliderTrack');
  if (track) track.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
  document.querySelectorAll('.bdot').forEach((d, i) => {
    d.classList.toggle('active', i === currentBannerIndex);
  });
}

// ক্যাটাগরি ও সার্ভিস
function renderCategories() {
  const c = getActiveContent();
  const m = getActiveMedia();
  const box = document.getElementById('categoryRow');
  if (!box) return;
  const allCategory = c.categories.find(cat => cat.id === 'all') || c.categories[0];
  const marqueeCategories = c.categories.filter(cat => cat !== allCategory);
  const renderButton = (cat, isClone = false) => `
    <button type="button" class="cpill ${cat.id === allCategory.id ? 'active' : ''} ${!isClone && cat.id === allCategory.id ? 'cats-all-button' : ''}" data-category="${cat.id}"
      aria-pressed="${cat.id === allCategory.id}" ${isClone ? 'tabindex="-1"' : ''}
      onclick="filterServices('${cat.id}', this)">
      <span class="cpill-icon">${(m.categories && m.categories[cat.id]) || ''}</span> ${cat.name}
    </button>
  `;
  const renderGroup = isClone => marqueeCategories.map(cat => renderButton(cat, isClone)).join('');

  box.innerHTML = `
    ${renderButton(allCategory)}
    <div class="cats-marquee">
      <div class="cats-marquee-track">
        <div class="cats-marquee-group">${renderGroup(false)}</div>
        <div class="cats-marquee-group" aria-hidden="true">${renderGroup(true)}</div>
      </div>
    </div>
  `;
}

function renderServices(catId) {
  const c = getActiveContent();
  const m = getActiveMedia();
  const box = document.getElementById('sg');
  const items = catId === 'all' ? c.services : c.services.filter(s => s.cat === catId);

  box.innerHTML = items.length ? items.map(s => {
    const photo = m.servicePhotos[s.id] || '';
    return `
      <div class="sc">
        <div class="sc-img-wrap">
          ${photo ? `<img src="${photo}" alt="${s.name}" onerror="this.parentElement.innerHTML='<span class=\\'sc-img-placeholder\\'>🛡️</span>';"/>` : `<span class="sc-img-placeholder" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="76" height="76" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 2 20 5v6c0 5.2-3.4 8.8-8 10.7C7.4 19.8 4 16.2 4 11V5l8-3Z"/><circle cx="12" cy="10" r="2"/><path d="M8.5 17c1-2 6.5-2 7.5 0"/></svg></span>`}
        </div>
        <div class="sc-body">
          <div>
            <h3>${s.name}</h3>
            <p class="sc-desc">${s.desc}</p>
          </div>
          <div>
            <div class="sc-price">
              <div><span>৮ ঘণ্টা:</span><strong>${s.price8h}</strong></div>
              <div><span>১২ ঘণ্টা:</span><strong>${s.price12h}</strong></div>
            </div>
            <button class="btn-appt" style="width:100%;justify-content:center" onclick="quickBook('${s.name}')">
              বুক করুন
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('') : '<p class="services-empty">এই বিভাগে এখন কোনো সেবা নেই।</p>';
  initScrollReveals(box);
}

function initScrollReveals(root = document) {
  const elements = root.querySelectorAll('.sortable-section, .sc');
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('reveal-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }

  elements.forEach(element => {
    if (element.classList.contains('reveal-ready')) return;
    element.classList.add('reveal-ready');
    const bounds = element.getBoundingClientRect();
    if (bounds.top <= window.innerHeight && bounds.bottom >= 0) {
      element.classList.add('reveal-visible');
    } else {
      revealObserver.observe(element);
    }
  });
}

function filterServices(catId, el) {
  document.querySelectorAll('.cpill').forEach(button => {
    const isActive = button.dataset.category === catId;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  renderServices(catId);
}

function toggleMobileMenu() {
  const drawer = document.getElementById('mobileMenuDrawer');
  const button = document.getElementById('mobileMenuBtn');
  if (!drawer || !button) return;
  const open = !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন');
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileMenuDrawer');
  const button = document.getElementById('mobileMenuBtn');
  if (drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }
  if (button) {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'মেনু খুলুন');
  }
}

function scrollToMobileOrder() {
  closeMobileMenu();
  const section = document.getElementById('sec-appointment');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

function quickBook(name) {
  document.getElementById('custService').value = name;
  document.getElementById('sec-appointment').scrollIntoView({ behavior: 'smooth' });
}

// ডুয়েল সাবমিশন: GOOGLE SHEETS + WHATSAPP
async function handleAppointmentSubmit(e) {
  e.preventDefault();
  const c = getActiveContent();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const service = document.getElementById('custService').value;
  const shiftControl = document.getElementById('custShift');
  const shift = shiftControl ? shiftControl.value : '';
  const msg = document.getElementById('custMsg').value.trim();
  const time = new Date().toLocaleString('bn-BD');

  const booking = { name, phone, service, shift, msg, time, referencePhone: c.contact.phone, address: c.contact.address };

  let myBookings = JSON.parse(localStorage.getItem('hundred_my_bookings') || '[]');
  myBookings.unshift(booking);
  localStorage.setItem('hundred_my_bookings', JSON.stringify(myBookings));

  let allBookings = JSON.parse(localStorage.getItem('hundred_all_bookings') || '[]');
  allBookings.unshift(booking);
  localStorage.setItem('hundred_all_bookings', JSON.stringify(allBookings));

  // Google Apps Script Web App endpoint: set googleSheetWebAppUrl in js/content.js
  if (c.admin.googleSheetWebAppUrl) {
    try {
      fetch(c.admin.googleSheetWebAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
      });
    } catch(err){}
  }

  const waText = `Hundred Security - নিরাপত্তা সেবা রিকোয়েস্ট\nনাম: ${name}\nগ্রাহক ফোন: ${phone}\nনির্বাচিত সেবা: ${service}\nডিউটি: ${shift}\nবিশেষ আবেদন: ${msg || 'উল্লেখ নেই'}\nযোগাযোগ নম্বর রেফারেন্স: 01998972774\nঠিকানা: ঢাকা, বাংলাদেশ\nসময়: ${time}`;
  const waUrl = `https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(waText)}`;
  
  document.getElementById('bookingStatus').innerText = "✅ বুকিং সম্পন্ন হয়েছে! হোয়াটসঅ্যাপে পাঠানো হচ্ছে...";
  setTimeout(() => window.open(waUrl, '_blank'), 500);
}

function initPixel() {
  const c = getActiveContent();
  if (c.admin.pixelCode) {
    document.getElementById('pixel-container').innerHTML = c.admin.pixelCode;
  }
}

function openVisitorBookingsModal() {
  const list = JSON.parse(localStorage.getItem('hundred_my_bookings') || '[]');
  alert(`📋 আপনার বুকিং তালিকা:\n\n${list.length ? list.map((b,i)=>`${i+1}. ${b.service} (${b.time})`).join('\n') : 'কোনো বুকিং জমা নেই।'}`);
}