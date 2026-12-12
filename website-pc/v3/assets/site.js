/* Pawan Computers - V2 shared scripts */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');

  /* ---- Mobile menu ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 960) closeMenu(); });
  }

  /* ---- Reveal on scroll ---- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Chips: single select (data-single) or multi select ---- */
  document.querySelectorAll('.chips').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      if (group.hasAttribute('data-single')) {
        group.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      } else {
        chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      }
      group.classList.remove('invalid');
    });
  });

  /* ---- Tabs ---- */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = true;
      });
      var shown = document.getElementById(tab.getAttribute('aria-controls'));
      if (shown) shown.hidden = false;
      list.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
      });
    });
  });

  /* ---- Booking count badges (pages that load parts.js) ---- */
  if (typeof BookingStore !== 'undefined') {
    var paint = function () {
      var n = BookingStore.count();
      document.querySelectorAll('[data-booking-count]').forEach(function (el) { el.textContent = n; });
      document.querySelectorAll('[data-booking-has]').forEach(function (el) { el.hidden = n === 0; });
    };
    BookingStore.onChange(paint); paint();
  }

  /* ---- Info buttons (Repeat Order, Contract Renewal) ---- */
  document.querySelectorAll('[data-info]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); showToast(b.getAttribute('data-info'), 6000); });
  });
})();

/* ---- Toast ---- */
function showToast(msg, ms) {
  var t = document.getElementById('toast');
  if (!t) { alert(msg); return; }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(function () { t.classList.remove('show'); }, ms || 2600);
}

function selectedChips(id) {
  return Array.prototype.slice.call(document.querySelectorAll('#' + id + ' .chip[aria-pressed="true"]'))
    .map(function (c) { return c.getAttribute('data-value'); });
}

/* ---- Google Sheet packing: same string format as V1 ---- */
function packForGoogleSheet(form, name, contact, req, desc) {
  form.querySelector('textarea[name="entry.1054989882"]').value =
    `NAME_START\n${name}\nNAME_FINISH\nCNTCT_START\n${contact}\nCNTCT_FINISH\nREQ_START\n${req}\nREQ_FINISH\nDESC_START\n${desc}\nDESC_FINISH`;
}

/* Request Service form (home page and contact page) */
function submitService(e, form) {
  var req = selectedChips('req-chips')[0] || '';
  if (!req) {
    e.preventDefault();
    document.getElementById('req-chips').classList.add('invalid');
    showToast('Please choose the type of service you need.');
    return false;
  }
  var name = document.getElementById('name-input').value;
  var contact = document.getElementById('contact-input').value;
  var desc = document.getElementById('desc-textarea').value;
  packForGoogleSheet(form, name, contact, req, desc);
  return true;
}

/* Bulk enquiry form */
function submitBulk(e, form) {
  var v = function (id) { return document.getElementById(id).value.trim(); };
  var cats = selectedChips('bulk-cats');
  if (!cats.length) {
    e.preventDefault();
    document.getElementById('bulk-cats').classList.add('invalid');
    showToast('Please pick at least one product category.');
    return false;
  }
  var desc = `BULK ENQUIRY\nCompany: ${v('bl-company')}\nContact person: ${v('bl-person')}\nGSTIN: ${v('bl-gst') || '-'}\nBuyer type: ${v('bl-type')}\nCategories: ${cats.join(', ')}\nRequirement:\n${v('bl-req')}\nDelivery location(s): ${v('bl-location')}\nOn-site installation needed: ${v('bl-install')}\nTimeline: ${v('bl-timeline')}`;
  packForGoogleSheet(form, v('bl-company'), v('bl-contact'), 'bulk-enquiry', desc);
  return true;
}
