/* Pawan Computers - home page quick RAM order. Uses the same parts list and
   booking queue as the Book Parts page (assets/parts.js). */
(function () {
  'use strict';
  var box = document.getElementById('quick-ram');
  if (!box) return;
  var list = document.getElementById('quick-ram-list');
  var current = 'DDR4';

  function ramFor(gen) {
    return PARTS.filter(function (p) {
      return p.cat === 'ram' && new RegExp('^' + gen + '(L)?\\b').test(p.name);
    });
  }
  function render() {
    list.innerHTML = ramFor(current).map(function (p) {
      var inQ = BookingStore.qty(p.id);
      var isQuote = p.pricing.type === 'quote';
      return '<li class="qr-item' + (inQ ? ' in-booking' : '') + '">' +
        '<div class="qr-info"><strong>' + p.name + '</strong><span>' + p.spec + '</span>' +
        '<span class="qr-price' + (isQuote ? ' quote' : '') + '">' + priceText(p.pricing) +
        (p.pricing.moq ? ' <em>· MOQ ' + p.pricing.moq + '</em>' : '') + '</span></div>' +
        '<button type="button" class="btn btn-sm ' + (inQ ? 'btn-light' : (isQuote ? 'btn-accent' : 'btn-primary')) + '" data-qr-add="' + p.id + '">' +
        (inQ ? 'Added ×' + inQ : (isQuote ? 'Quote' : 'Add')) + '</button></li>';
    }).join('');
  }
  box.querySelector('[role="tablist"]').addEventListener('tabchange', function (e) {
    current = e.detail.getAttribute('data-gen'); render();
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-qr-add]'); if (!b) return;
    var p = findPart(b.getAttribute('data-qr-add'));
    BookingStore.add(p.id, minQty(p));
    showToast('Added to your queue: ' + p.name + ' × ' + minQty(p));
  });
  BookingStore.onChange(render);
  render();
})();
