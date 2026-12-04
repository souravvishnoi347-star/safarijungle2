/* ==========================================================================
   JUNGLE SAFARI HARIDWAR — Interactive Brand Application Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile Menu Toggle ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  /* ---------- Zone Filter Tabs ---------- */
  const zoneTabs = document.querySelectorAll('.zone-tab');
  const routeCards = document.querySelectorAll('.route-card');
  if (zoneTabs.length && routeCards.length) {
    zoneTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        zoneTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.getAttribute('data-zone-filter');
        routeCards.forEach(card => {
          const cat = card.getAttribute('data-zone-type') || '';
          card.style.display = (filter === 'all' || cat.includes(filter)) ? 'flex' : 'none';
        });
      });
    });
  }

  /* ---------- Select Route into Booking Form ---------- */
  const zoneSelect = document.getElementById('bookingZone');
  document.querySelectorAll('[data-select-zone]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetVal = btn.getAttribute('data-select-zone');
      if (zoneSelect && targetVal) {
        zoneSelect.value = targetVal;
      }
    });
  });

  /* ---------- Booking Enquiry Form -> WhatsApp + Confirmation ---------- */
  const bookingForm = document.getElementById('safariEnquiryForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('guestName')?.value || '').trim();
      const phone = (document.getElementById('guestPhone')?.value || '').trim();
      const zoneLabel = zoneSelect && zoneSelect.selectedIndex >= 0
        ? zoneSelect.options[zoneSelect.selectedIndex].text
        : 'Haridwar Safari Route';
      const date = (document.getElementById('guestDate')?.value || '').trim();
      const shift = (document.getElementById('guestShift')?.value || 'Morning (6:00 AM – 9:00 AM)');
      const guests = (document.getElementById('guestCount')?.value || '1-6');
      const note = (document.getElementById('guestNote')?.value || '').trim();

      let msg =
        `*Jungle Safari Haridwar — Booking Enquiry*\n` +
        `──────────────────────\n` +
        `👤 *Name:* ${name}\n` +
        `📱 *Phone:* ${phone}\n` +
        `📍 *Route:* ${zoneLabel}\n` +
        `📅 *Date:* ${date}\n` +
        `🕐 *Shift:* ${shift}\n` +
        `👥 *Guests:* ${guests}\n`;
      if (note) msg += `💬 *Note:* ${note}\n`;
      msg += `──────────────────────\nPlease share Gypsy slot availability.`;

      const waUrl = `https://wa.me/919675667921?text=${encodeURIComponent(msg)}`;
      try {
        window.open(waUrl, '_blank', 'noopener');
      } catch (err) {}

      const card = document.getElementById('bookingFormCard');
      if (card) {
        card.innerHTML = `
          <div style="text-align:center; padding:24px 12px;">
            <div style="width:60px;height:60px;border-radius:50%;background:#e7f6ec;color:#1f9d55;display:flex;align-items:center;justify-content:center;font-size:30px;margin:0 auto 14px;">✓</div>
            <h3 style="margin-bottom:8px;">Enquiry Ready!</h3>
            <p style="font-size:0.94rem;color:#525954;margin-bottom:18px;">
              Thank you <strong>${name}</strong>. Our Haridwar team is checking Gypsy availability for <strong>${zoneLabel}</strong>.
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
              <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">💬 Open WhatsApp Chat</a>
              <a href="tel:+919675667921" class="btn btn-dark">📞 Call +91 96756 67921</a>
            </div>
          </div>
        `;
      }
    });
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const isOpen = panel.style.maxHeight && panel.style.maxHeight !== '0px';
      document.querySelectorAll('.faq-panel').forEach(p => { p.style.maxHeight = null; });
      document.querySelectorAll('.faq-btn span').forEach(s => { s.textContent = '+'; });
      if (!isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        const icon = btn.querySelector('span');
        if (icon) icon.textContent = '−';
      }
    });
  });

  /* ---------- Certificate Modal Viewer ---------- */
  const certBackdrop = document.getElementById('certModalBackdrop');
  if (certBackdrop) {
    const certImg = document.getElementById('certModalImg');
    const certName = document.getElementById('certModalName');
    const certId = document.getElementById('certModalId');
    const certClose = document.getElementById('certModalClose');

    document.querySelectorAll('.btn-open-cert').forEach(btn => {
      btn.addEventListener('click', () => {
        certImg.src = btn.getAttribute('data-cert');
        certName.textContent = btn.getAttribute('data-name') || 'NCVET Certificate';
        certId.textContent = btn.getAttribute('data-certid') || '';
        certBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeCert = () => {
      certBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (certClose) certClose.addEventListener('click', closeCert);
    certBackdrop.addEventListener('click', (e) => { if (e.target === certBackdrop) closeCert(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && certBackdrop.classList.contains('open')) closeCert(); });
  }

  /* ---------- Fullscreen Interactive Picture Slider (.bento-card & .board-card) ---------- */
  const galleryImgs = Array.from(document.querySelectorAll('.bento-card img, .board-card img'));
  if (galleryImgs.length) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="slider-modal-inner">
        <div class="slider-top">
          <span class="slider-badge" id="sliderCount">1 / ${galleryImgs.length}</span>
          <button class="modal-close-btn" id="sliderClose" aria-label="Close">&times;</button>
        </div>
        <div class="slider-stage" id="sliderStage">
          <button class="slider-arrow prev" id="sliderPrev" aria-label="Previous">&#8249;</button>
          <img src="" alt="" id="sliderMainImg">
          <button class="slider-arrow next" id="sliderNext" aria-label="Next">&#8250;</button>
        </div>
        <div class="slider-caption">
          <h4 id="sliderTitle" style="color:#f3b868;margin-bottom:2px;"></h4>
          <p id="sliderDesc" style="font-size:0.86rem;color:rgba(255,255,255,0.82);margin:0;"></p>
        </div>
        <div class="slider-thumbs" id="sliderThumbs"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const mainImg = document.getElementById('sliderMainImg');
    const countEl = document.getElementById('sliderCount');
    const titleEl = document.getElementById('sliderTitle');
    const descEl = document.getElementById('sliderDesc');
    const thumbsEl = document.getElementById('sliderThumbs');
    const stageEl = document.getElementById('sliderStage');
    let cur = 0;

    const items = galleryImgs.map((img, i) => {
      const card = img.closest('.bento-card, .board-card');
      const title = card?.querySelector('h4')?.textContent || img.alt || 'Jungle Safari Haridwar Photo';
      const desc = card?.querySelector('span, p')?.textContent || '';
      card.addEventListener('click', () => openAt(i));

      const th = document.createElement('img');
      th.src = img.src;
      th.alt = img.alt || '';
      th.className = 'slider-thumb';
      th.addEventListener('click', () => show(i));
      thumbsEl.appendChild(th);

      return { src: img.src, alt: img.alt || 'Jungle Safari Haridwar Photo', title, desc };
    });

    const thEls = thumbsEl.querySelectorAll('.slider-thumb');

    const show = (i) => {
      cur = (i + items.length) % items.length;
      mainImg.src = items[cur].src;
      mainImg.alt = items[cur].alt;
      countEl.textContent = `${cur + 1} / ${items.length}`;
      titleEl.textContent = items[cur].title;
      descEl.textContent = items[cur].desc;
      thEls.forEach((t, idx) => t.classList.toggle('active', idx === cur));
    };

    const openAt = (i = 0) => {
      show(i);
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.btn-open-slider').forEach(b => b.addEventListener('click', () => openAt(0)));
    document.getElementById('sliderPrev').addEventListener('click', (e) => { e.stopPropagation(); show(cur - 1); });
    document.getElementById('sliderNext').addEventListener('click', (e) => { e.stopPropagation(); show(cur + 1); });
    document.getElementById('sliderClose').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target === stageEl) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });

    let sx = 0;
    stageEl.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].screenX; }, { passive: true });
    stageEl.addEventListener('touchend', (e) => {
      const dx = sx - e.changedTouches[0].screenX;
      if (Math.abs(dx) > 40) show(dx > 0 ? cur + 1 : cur - 1);
    }, { passive: true });
  }
});
