/* Client-side pagination + search + filters for the publications list.
   No dependencies. If JS is off, the full list is simply shown. */
(function () {
  var list = document.getElementById('pub-list');
  if (!list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll('li.pub'));
  var perPage = parseInt(list.getAttribute('data-per-page'), 10) || 10;
  var nav = document.getElementById('pub-pagination');
  var search = document.getElementById('pub-search');
  var typeSel = document.getElementById('pub-type');
  var yearSel = document.getElementById('pub-year');
  var count = document.getElementById('pub-count');
  document.getElementById('pub-controls').hidden = false;

  // Read initial state from the URL (?page=2&q=…&type=…&year=…) so pages are linkable
  var params = new URLSearchParams(location.search);
  var page = parseInt(params.get('page'), 10) || 1;
  search.value = params.get('q') || '';
  typeSel.value = params.get('type') || '';
  yearSel.value = params.get('year') || '';

  function matches(li) {
    var q = search.value.trim().toLowerCase();
    if (q && li.textContent.toLowerCase().indexOf(q) === -1) return false;
    if (typeSel.value && li.getAttribute('data-type') !== typeSel.value) return false;
    if (yearSel.value && li.getAttribute('data-year') !== yearSel.value) return false;
    return true;
  }

  function updateUrl() {
    var p = new URLSearchParams();
    if (page > 1) p.set('page', page);
    if (search.value.trim()) p.set('q', search.value.trim());
    if (typeSel.value) p.set('type', typeSel.value);
    if (yearSel.value) p.set('year', yearSel.value);
    var qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  function button(label, target, opts) {
    opts = opts || {};
    var el = document.createElement(opts.disabled || opts.current ? 'span' : 'a');
    el.className = 'page-link' + (opts.current ? ' current' : '') + (opts.disabled ? ' disabled' : '');
    el.textContent = label;
    if (opts.current) el.setAttribute('aria-current', 'page');
    if (!opts.disabled && !opts.current) {
      el.href = '#';
      el.addEventListener('click', function (e) {
        e.preventDefault();
        page = target;
        render();
        list.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    return el;
  }

  // Page numbers with ellipses: 1 … 4 5 6 … 12
  function pageNumbers(total) {
    var out = [], i;
    for (i = 1; i <= total; i++) {
      if (i === 1 || i === total || Math.abs(i - page) <= 1) out.push(i);
      else if (out[out.length - 1] !== '…') out.push('…');
    }
    return out;
  }

  function render() {
    var visible = items.filter(matches);
    var total = Math.max(1, Math.ceil(visible.length / perPage));
    if (page > total) page = total;
    if (page < 1) page = 1;
    var start = (page - 1) * perPage, end = start + perPage;

    items.forEach(function (li) { li.hidden = true; });
    visible.slice(start, end).forEach(function (li) { li.hidden = false; });
    list.start = start + 1; // keep numbering continuous across pages

    count.textContent = visible.length + ' of ' + items.length + ' publications';

    nav.innerHTML = '';
    if (total > 1) {
      nav.appendChild(button('← Prev', page - 1, { disabled: page === 1 }));
      pageNumbers(total).forEach(function (n) {
        if (n === '…') {
          var s = document.createElement('span');
          s.className = 'page-link ellipsis';
          s.textContent = '…';
          nav.appendChild(s);
        } else {
          nav.appendChild(button(String(n), n, { current: n === page }));
        }
      });
      nav.appendChild(button('Next →', page + 1, { disabled: page === total }));
    }
    updateUrl();
  }

  function reset() { page = 1; render(); }
  search.addEventListener('input', reset);
  typeSel.addEventListener('change', reset);
  yearSel.addEventListener('change', reset);
  render();
})();
