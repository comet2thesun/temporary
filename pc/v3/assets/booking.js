/* Pawan Computers - Book Parts page: catalog, quick search, sort and booking screen.
   Products and prices live in assets/parts.js. */
(function () {
  'use strict';
  var grid = document.getElementById('parts-grid');
  if (!grid) return;

  var currentCat = 'all';
  var ICON_TRASH = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
  var ICON_BOX = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg>';

  /* ---------- Catalog ---------- */
  function sortValue(p) {
    if (p.pricing.type === 'fixed') return p.pricing.price;
    if (p.pricing.type === 'range') return p.pricing.min;
    return null;
  }
  function sortedParts() {
    var mode = document.getElementById('part-sort').value;
    var list = PARTS.slice();
    if (mode === 'low' || mode === 'high') {
      list.sort(function (a, b) {
        var x = sortValue(a), y = sortValue(b);
        if (x === null && y === null) return 0;
        if (x === null) return 1;      // quotes always last
        if (y === null) return -1;
        return mode === 'low' ? x - y : y - x;
      });
    } else if (mode === 'name') {
      list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }
    return list;
  }
  function cardHtml(p) {
    var moq = minQty(p);
    var isQuote = p.pricing.type === 'quote';
    return '<article class="part-card" data-cat="' + p.cat + '" data-id="' + p.id + '">' +
      '<div class="part-tags"><span class="tag">' + (CAT_NAMES[p.cat] || p.cat) + '</span>' +
      (p.pricing.moq ? '<span class="tag moq">MOQ ' + p.pricing.moq + ' units</span>' : '') +
      '<span class="tag added" hidden>In booking</span></div>' +
      '<h3>' + p.name + '</h3>' +
      '<p class="part-spec">' + p.spec + '</p>' +
      '<div class="price-row"><div class="price-label' + (isQuote ? ' quote' : '') + '">' + priceText(p.pricing) + '</div>' +
      '<div class="price-type">' + priceTypeText(p.pricing) + '</div></div>' +
      '<div class="part-actions">' +
        '<div class="stepper">' +
          '<button type="button" aria-label="Decrease quantity" data-step="-1">−</button>' +
          '<input type="number" inputmode="numeric" min="' + moq + '" value="' + moq + '" aria-label="Quantity for ' + p.name + '" id="qty-' + p.id + '">' +
          '<button type="button" aria-label="Increase quantity" data-step="1">+</button>' +
        '</div>' +
        '<button type="button" class="btn ' + (isQuote ? 'btn-accent' : 'btn-primary') + '" data-add>' + (isQuote ? 'Request Quote' : 'Add') + '</button>' +
      '</div></article>';
  }
  function renderParts() {
    grid.innerHTML = sortedParts().map(cardHtml).join('') +
      '<div class="empty-results" id="no-results" hidden>No parts match your search. Try another word, or pick "Any Other Component" under Other.</div>';
    applyFilters(); markCards();
  }
  function applyFilters() {
    var q = document.getElementById('part-search').value.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    var shown = 0;
    grid.querySelectorAll('.part-card').forEach(function (c) {
      var p = findPart(c.dataset.id);
      var text = (p.name + ' ' + p.spec + ' ' + (CAT_NAMES[p.cat] || '') + ' ' + priceTypeText(p.pricing)).toLowerCase();
      var ok = (currentCat === 'all' || p.cat === currentCat) && words.every(function (w) { return text.indexOf(w) > -1; });
      c.hidden = !ok;
      if (ok) shown++;
    });
    document.getElementById('no-results').hidden = shown > 0;
    var rc = document.getElementById('result-count');
    if (rc) rc.textContent = shown + (shown === 1 ? ' part' : ' parts');
  }
  function markCards() {
    grid.querySelectorAll('.part-card').forEach(function (c) {
      var inB = BookingStore.qty(c.dataset.id) > 0;
      c.classList.toggle('in-booking', inB);
      c.querySelector('.tag.added').hidden = !inB;
    });
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.part-card'); if (!card) return;
    var id = card.dataset.id; var p = findPart(id); var input = document.getElementById('qty-' + id);
    var step = e.target.closest('[data-step]');
    if (step) {
      var q = (parseInt(input.value, 10) || minQty(p)) + parseInt(step.dataset.step, 10);
      input.value = Math.max(q, minQty(p));
      return;
    }
    if (e.target.closest('[data-add]')) {
      var n = parseInt(input.value, 10) || minQty(p);
      if (n < minQty(p)) { showToast(p.name + ' has a minimum order of ' + minQty(p) + ' units.'); n = minQty(p); input.value = n; }
      BookingStore.add(id, n);
      showToast('Added: ' + p.name + ' × ' + n);
    }
  });

  document.querySelectorAll('.filter-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      currentCat = b.dataset.cat;
      document.querySelectorAll('.filter-btn').forEach(function (x) {
        x.classList.toggle('active', x === b);
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      applyFilters();
    });
  });
  document.getElementById('part-search').addEventListener('input', applyFilters);
  document.getElementById('part-sort').addEventListener('change', renderParts);

  /* Pick a category from the address, e.g. parts.html?cat=ram */
  var urlCat = new URLSearchParams(location.search).get('cat');
  if (urlCat) {
    var btn = document.querySelector('.filter-btn[data-cat="' + urlCat + '"]');
    if (btn) { currentCat = urlCat; document.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.toggle('active', x === btn); x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); }); }
  }

  /* ---------- Booking screen (covers the whole page) ---------- */
  var drawer = document.getElementById('booking-screen');
  var behind = document.querySelectorAll('[data-behind-drawer]');
  var openedByPush = false;
  var lastFocus = null;

  function renderBooking() {
    var list = document.getElementById('booking-list');
    var ids = BookingStore.ids();
    document.getElementById('booking-form-wrap').hidden = ids.length === 0;
    if (!ids.length) {
      list.innerHTML = '<div class="empty">' + ICON_BOX + '<p>No parts added yet.</p><button type="button" class="btn btn-primary btn-sm" data-close-booking>Browse parts</button></div>';
      return;
    }
    var lo = 0, hi = 0, quotes = 0;
    var rows = ids.map(function (id) {
      var p = findPart(id); var q = BookingStore.qty(id);
      var est = lineEstimate(p.pricing, q);
      if (est) { lo += est[0]; hi += est[1]; } else quotes++;
      var estTxt = est ? (est[0] === est[1] ? inr(est[0]) : inr(est[0]) + ' – ' + inr(est[1])) : 'Quote';
      return '<div class="booking-item" data-id="' + id + '"><div><strong>' + p.name + '</strong><span class="note">' + priceText(p.pricing) +
        (p.pricing.moq ? ' · MOQ ' + p.pricing.moq : '') + ' · Est. ' + estTxt + '</span></div>' +
        '<div class="stepper"><button type="button" aria-label="Decrease quantity" data-bstep="-1">−</button>' +
        '<input type="number" inputmode="numeric" min="' + minQty(p) + '" value="' + q + '" aria-label="Quantity for ' + p.name + '">' +
        '<button type="button" aria-label="Increase quantity" data-bstep="1">+</button></div>' +
        '<button type="button" class="remove-btn" data-remove aria-label="Remove ' + p.name + '">' + ICON_TRASH + '</button></div>';
    }).join('');
    var total = (lo || hi) ? ('Estimated: ' + (lo === hi ? inr(lo) : inr(lo) + ' – ' + inr(hi))) : '';
    if (quotes) total += (total ? ' + ' : '') + quotes + ' item(s) on quote';
    list.innerHTML = rows + '<div class="booking-total">' + total + '</div>';
  }

  document.getElementById('booking-list').addEventListener('click', function (e) {
    var row = e.target.closest('.booking-item'); if (!row) return;
    var id = row.dataset.id;
    var st = e.target.closest('[data-bstep]');
    if (st) BookingStore.set(id, BookingStore.qty(id) + parseInt(st.dataset.bstep, 10));
    if (e.target.closest('[data-remove]')) BookingStore.remove(id);
  });
  document.getElementById('booking-list').addEventListener('change', function (e) {
    var row = e.target.closest('.booking-item');
    if (row && e.target.matches('input')) BookingStore.set(row.dataset.id, e.target.value);
  });

  function showDrawer() {
    if (!drawer.hidden) return;
    lastFocus = document.activeElement;
    renderBooking();
    drawer.hidden = false;
    document.body.classList.add('drawer-open');
    behind.forEach(function (el) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); });
    drawer.scrollTop = 0;
    var t = drawer.querySelector('.drawer-back'); if (t) t.focus();
  }
  function hideDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove('drawer-open');
    behind.forEach(function (el) { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function openBooking() {
    if (location.hash !== '#book') { history.pushState({ booking: true }, '', '#book'); openedByPush = true; }
    showDrawer();
  }
  function closeBooking() {
    if (openedByPush && history.state && history.state.booking) { history.back(); return; }  // popstate hides it
    openedByPush = false;
    history.replaceState(null, '', location.pathname + location.search);
    hideDrawer();
  }
  window.addEventListener('popstate', function () {
    if (location.hash === '#book') showDrawer(); else { openedByPush = false; hideDrawer(); }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-booking]')) { e.preventDefault(); openBooking(); }
    else if (e.target.closest('[data-close-booking]')) { e.preventDefault(); closeBooking(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) closeBooking(); });

  BookingStore.onChange(function () { markCards(); if (!drawer.hidden) renderBooking(); });

  /* Form: same Google Form and string format as V1 */
  window.submitBooking = function (e, form) {
    var ids = BookingStore.ids();
    if (!ids.length) { e.preventDefault(); showToast('Please add at least one part to your booking.'); return false; }
    var lines = ids.map(function (id) {
      var p = findPart(id);
      return '- ' + p.name + ' x ' + BookingStore.qty(id) + ' [' + priceTypeText(p.pricing) + ': ' + priceText(p.pricing).replace(/₹/g, 'Rs ') + (p.pricing.moq ? ', MOQ ' + p.pricing.moq : '') + ']';
    }).join('\n');
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var desc = 'PARTS BOOKING\n' + lines + '\n\nInstall location: ' + v('bk-location') + '\nPreferred date: ' + (v('bk-date') || 'Any') + '\nPreferred slot: ' + v('bk-slot') + '\nSystem & notes: ' + (v('bk-system') || '-');
    packForGoogleSheet(form, v('bk-name'), v('bk-contact'), 'parts-booking', desc);
    try { localStorage.removeItem('pc-booking-queue'); } catch (err) { /* ignore */ }
    return true;
  };

  renderParts();
  if (location.hash === '#book') showDrawer();
})();
