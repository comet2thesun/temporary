/* Pawan Computers style factory - shared script used by every design.
   1) Parts list (same as V3; edit prices here and in v3/assets/parts.js)
   2) Booking queue (same browser key as V3, so the queue carries over)
   3) Quick RAM order widget
   4) Request form that posts to the same Google Form as V1/V3 */

/* Where the Book Parts button goes. The factory sits next to v3/. */
var BOOK_PARTS_URL = '../../v3/parts.html';

/* ==================================================================
   PAWAN COMPUTERS - PARTS CATALOG
   Edit this list to change products and prices. Both the home page
   quick RAM order and the Book Parts page read from it.
   pricing types:
     { type: 'fixed', price: 1850 }                  -> "Rs 1,850"
     { type: 'fixed', price: 650, moq: 5 }           -> fixed price + minimum order qty
     { type: 'range', min: 2900, max: 3600 }         -> "Rs 2,900 - Rs 3,600"
     { type: 'range', min: 60, max: 90, moq: 25 }    -> range + minimum order qty
     { type: 'quote' }                               -> "Request Quote"
   categories: ram, ssd, hdd, ups, monitor, other
   The home page quick RAM order shows RAM items whose name starts
   with DDR3, DDR3L, DDR4 or DDR5.
   ================================================================== */
const PARTS = [
  { id: 'ram-ddr3-8-d',  cat: 'ram', name: 'DDR3 8GB Desktop RAM',  spec: '1600 MHz, DIMM, 240-pin. For older desktops and workstations.', pricing: { type: 'fixed', price: 1450 } },
  { id: 'ram-ddr3l-4-l', cat: 'ram', name: 'DDR3L 4GB Laptop RAM',  spec: '1600 MHz, SO-DIMM, 1.35V low voltage.', pricing: { type: 'range', min: 750, max: 950 } },
  { id: 'ram-ddr4-8-d',  cat: 'ram', name: 'DDR4 8GB Desktop RAM',  spec: '3200 MHz, DIMM, 288-pin.', pricing: { type: 'fixed', price: 1850 } },
  { id: 'ram-ddr4-16-l', cat: 'ram', name: 'DDR4 16GB Laptop RAM',  spec: '3200 MHz, SO-DIMM, 260-pin.', pricing: { type: 'range', min: 3200, max: 3900 } },
  { id: 'ram-ddr4-8-bulk', cat: 'ram', name: 'DDR4 8GB RAM (Office Lot)', spec: '3200 MHz desktop modules for office-wide upgrades.', pricing: { type: 'fixed', price: 1750, moq: 10 } },
  { id: 'ram-ddr5-16-d', cat: 'ram', name: 'DDR5 16GB Desktop RAM', spec: '5600 MHz, DIMM, for Intel 12th gen+ and AMD AM5.', pricing: { type: 'fixed', price: 4600 } },
  { id: 'ram-ddr5-32-k', cat: 'ram', name: 'DDR5 32GB Kit (2x16GB)', spec: '6000 MHz dual-channel kit for gaming and workstations.', pricing: { type: 'quote' } },
  { id: 'ssd-sata-256',  cat: 'ssd', name: '256GB SATA SSD',        spec: '2.5-inch SATA III. Ideal speed upgrade for old HDD systems.', pricing: { type: 'fixed', price: 1900 } },
  { id: 'ssd-nvme-512',  cat: 'ssd', name: '512GB NVMe SSD (Gen3)', spec: 'M.2 2280 PCIe Gen3 x4.', pricing: { type: 'range', min: 2900, max: 3600 } },
  { id: 'ssd-nvme-1tb',  cat: 'ssd', name: '1TB NVMe SSD (Gen4)',   spec: 'M.2 2280 PCIe Gen4 x4 for faster boot and large files.', pricing: { type: 'fixed', price: 6200 } },
  { id: 'ssd-sata-512-bulk', cat: 'ssd', name: '512GB SATA SSD (Office Lot)', spec: '2.5-inch SATA III for fleet upgrades.', pricing: { type: 'range', min: 2600, max: 3000, moq: 10 } },
  { id: 'ssd-2tb',       cat: 'ssd', name: '2TB NVMe / SATA SSD',   spec: 'Brand and interface as per your system.', pricing: { type: 'quote' } },
  { id: 'hdd-1tb-d',     cat: 'hdd', name: '1TB Desktop HDD',       spec: '3.5-inch, 7200 RPM, SATA.', pricing: { type: 'fixed', price: 3900 } },
  { id: 'hdd-1tb-l',     cat: 'hdd', name: '1TB Laptop HDD',        spec: '2.5-inch, 5400 RPM, SATA.', pricing: { type: 'range', min: 3600, max: 4300 } },
  { id: 'hdd-4tb-nas',   cat: 'hdd', name: '4TB NAS / Surveillance HDD', spec: '3.5-inch, 24x7 rated, for NAS and CCTV.', pricing: { type: 'quote' } },
  { id: 'ups-600',       cat: 'ups', name: '600VA Line Interactive UPS', spec: 'Backup for one desktop and monitor.', pricing: { type: 'fixed', price: 2800 } },
  { id: 'ups-1k',        cat: 'ups', name: '1kVA Line Interactive UPS',  spec: 'For a workstation with peripherals or a small network rack.', pricing: { type: 'range', min: 5200, max: 6500 } },
  { id: 'ups-online',    cat: 'ups', name: 'Online UPS (1 to 3 kVA)',    spec: 'Double-conversion UPS for servers and critical systems.', pricing: { type: 'quote' } },
  { id: 'mon-22',        cat: 'monitor', name: '22-inch Full HD Monitor', spec: '1920x1080, HDMI and VGA.', pricing: { type: 'range', min: 6500, max: 7800 } },
  { id: 'mon-24',        cat: 'monitor', name: '24-inch IPS Monitor',     spec: '1920x1080 IPS, HDMI, slim bezel.', pricing: { type: 'fixed', price: 9900 } },
  { id: 'mon-24-bulk',   cat: 'monitor', name: '22-inch Monitor (Office Lot)', spec: 'Full HD office monitors, installed at each desk.', pricing: { type: 'fixed', price: 6200, moq: 5 } },
  { id: 'mon-27',        cat: 'monitor', name: '27-inch QHD / 4K Monitor',  spec: 'For design, editing and multi-window work.', pricing: { type: 'quote' } },
  { id: 'oth-smps',      cat: 'other', name: 'SMPS Power Supply 450W',  spec: 'ATX power supply for desktops.', pricing: { type: 'range', min: 1800, max: 2600 } },
  { id: 'oth-wifi',      cat: 'other', name: 'USB Wi-Fi Adapter',        spec: 'Dual-band USB Wi-Fi for desktops.', pricing: { type: 'fixed', price: 650, moq: 5 } },
  { id: 'oth-cat6',      cat: 'other', name: 'Cat6 Patch Cords',         spec: '1 to 3 metre network cables.', pricing: { type: 'range', min: 60, max: 90, moq: 25 } },
  { id: 'oth-kbm',       cat: 'other', name: 'Keyboard & Mouse Combo',   spec: 'Wired USB combo.', pricing: { type: 'fixed', price: 750 } },
  { id: 'oth-gpu',       cat: 'other', name: 'Graphics Card',            spec: 'Model as per your budget, PSU and cabinet space.', pricing: { type: 'quote' } },
  { id: 'oth-custom',    cat: 'other', name: 'Any Other Component',      spec: 'Motherboard, processor, laptop battery, keyboard, screen and more.', pricing: { type: 'quote' } }
];

/* ------------------------------------------------------------------
   Shared helpers (no need to edit below this line)
   ------------------------------------------------------------------ */
var CAT_NAMES = { ram: 'RAM', ssd: 'SSD', hdd: 'HDD', ups: 'UPS', monitor: 'Monitor', other: 'Other' };
function inr(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
function priceText(p) {
  if (p.type === 'fixed') return inr(p.price);
  if (p.type === 'range') return inr(p.min) + ' – ' + inr(p.max);
  return 'Request Quote';
}
function priceTypeText(p) {
  if (p.type === 'fixed') return 'Fixed price';
  if (p.type === 'range') return 'Price range';
  return 'Price on request';
}
function findPart(id) { return PARTS.find(function (x) { return x.id === id; }); }
function minQty(p) { return p.pricing.moq || 1; }
function lineEstimate(p, q) {
  if (p.type === 'fixed') return [p.price * q, p.price * q];
  if (p.type === 'range') return [p.min * q, p.max * q];
  return null;
}

/* Booking queue, kept in the browser so it carries over between pages */
var BookingStore = (function () {
  var KEY = 'pc-booking-queue';
  var items = {};
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    Object.keys(raw).forEach(function (id) {
      var p = findPart(id); var q = parseInt(raw[id], 10);
      if (p && q > 0) items[id] = Math.max(q, minQty(p));
    });
  } catch (e) { items = {}; }
  var listeners = [];
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* private mode: queue stays for this page only */ }
    listeners.forEach(function (fn) { fn(); });
  }
  return {
    all: function () { return items; },
    ids: function () { return Object.keys(items); },
    count: function () { return Object.keys(items).length; },
    qty: function (id) { return items[id] || 0; },
    add: function (id, q) { var p = findPart(id); if (!p) return; items[id] = Math.max((items[id] || 0) + q, minQty(p)); save(); },
    set: function (id, q) { var p = findPart(id); if (!p) return; items[id] = Math.max(parseInt(q, 10) || minQty(p), minQty(p)); save(); },
    remove: function (id) { delete items[id]; save(); },
    clear: function () { items = {}; save(); },
    onChange: function (fn) { listeners.push(fn); }
  };
})();

/* ---- Toast ---- */
function pcToast(msg, ms) {
  var t = document.getElementById('pc-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'pc-toast';
    t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(pcToast._timer);
  pcToast._timer = setTimeout(function () { t.classList.remove('show'); }, ms || 2600);
}

function pcEsc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

/* ---- Quick RAM order ----
   Markup contract (each design styles these its own way):
   [data-qr]                       wrapper
     [data-qr-tabs] button[data-gen="DDR3|DDR4|DDR5"]   generation picker
     [data-qr-list]                list; items rendered as
        li.qr-item > .qr-info(.qr-name, .qr-spec, .qr-price) + button.qr-add
   [data-qr-count]                 anywhere: number of parts in the queue
   [data-qr-has]                   anywhere: shown only when the queue is not empty
   a[data-book-parts]              anywhere: link to Book Parts */
function pcRamFor(gen) {
  return PARTS.filter(function (p) {
    return p.cat === 'ram' && new RegExp('^' + gen + '(L)?\\b').test(p.name);
  });
}

function pcInitRam() {
  document.querySelectorAll('[data-qr]').forEach(function (box) {
    var list = box.querySelector('[data-qr-list]');
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[data-qr-tabs] [data-gen]'));
    var current = 'DDR4';
    function render() {
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-gen') === current)); });
      list.innerHTML = pcRamFor(current).map(function (p) {
        var inQ = BookingStore.qty(p.id);
        var quote = p.pricing.type === 'quote';
        return '<li class="qr-item' + (inQ ? ' is-added' : '') + '">' +
          '<div class="qr-info"><span class="qr-name">' + pcEsc(p.name) + '</span>' +
          '<span class="qr-spec">' + pcEsc(p.spec) + '</span>' +
          '<span class="qr-price' + (quote ? ' is-quote' : '') + '">' + pcEsc(priceText(p.pricing)) +
          (p.pricing.moq ? ' · MOQ ' + p.pricing.moq : '') + '</span></div>' +
          '<button type="button" class="qr-add" data-id="' + p.id + '" aria-label="Add ' + pcEsc(p.name) + ' to queue">' +
          (inQ ? 'Added ×' + inQ : '+ Add') + '</button></li>';
      }).join('');
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { current = t.getAttribute('data-gen'); render(); });
    });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.qr-add'); if (!b) return;
      var p = findPart(b.getAttribute('data-id')); if (!p) return;
      BookingStore.add(p.id, minQty(p));
      pcToast('Added to queue: ' + p.name + ' × ' + minQty(p));
    });
    BookingStore.onChange(render);
    render();
  });

  function paint() {
    var n = BookingStore.count();
    document.querySelectorAll('[data-qr-count]').forEach(function (el) { el.textContent = n; });
    document.querySelectorAll('[data-qr-has]').forEach(function (el) { el.hidden = n === 0; });
    document.querySelectorAll('a[data-book-parts]').forEach(function (a) {
      a.href = BOOK_PARTS_URL + (n ? '#book' : '');
      a.target = '_top';
    });
  }
  BookingStore.onChange(paint);
  paint();
}

/* ---- Request form: same Google Form and same packed string as V1/V3 ---- */
function packForGoogleSheet(form, name, contact, req, desc) {
  form.querySelector('textarea[name="entry.1054989882"]').value =
    `NAME_START\n${name}\nNAME_FINISH\nCNTCT_START\n${contact}\nCNTCT_FINISH\nREQ_START\n${req}\nREQ_FINISH\nDESC_START\n${desc}\nDESC_FINISH`;
}

function pcSubmit(e, form) {
  var f = function (k) { var el = form.querySelector('[data-f="' + k + '"]'); return el ? el.value.trim() : ''; };
  var req = f('req');
  if (['home', 'amc', 'other'].indexOf(req) < 0) {
    e.preventDefault();
    pcToast('Please choose the type of service you need.');
    return false;
  }
  packForGoogleSheet(form, f('name'), f('contact'), req, f('desc'));
  /* Inside the factory preview, Google's reply page cannot load in a frame,
     so open it in a new tab there. On its own, the page posts as V1 did. */
  if (window.self !== window.top) form.target = '_blank';
  return true;
}

/* Small helper for menus that some designs use */
function pcInitMenu() {
  document.querySelectorAll('[data-menu-btn]').forEach(function (b) {
    var m = document.getElementById(b.getAttribute('aria-controls'));
    if (!m) return;
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      m.hidden = !open;
    });
    m.addEventListener('click', function (e) {
      if (e.target.closest('a')) { b.setAttribute('aria-expanded', 'false'); m.hidden = true; }
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  pcInitRam();
  pcInitMenu();
  var y = document.querySelectorAll('[data-year]');
  y.forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
