// catalogue.js — φίλτρα + αναζήτηση στον κατάλογο
(function () {
  const P = window.__P || [];
  const grid = document.getElementById('grid');
  const empty = document.querySelector('.empty');
  const chips = Array.from(document.querySelectorAll('.chip[data-cat]'));
  const search = document.querySelector('.search');
  const CATS = {
    psomi: 'Ψωμί & Αρτοποιήματα', sfoliates: 'Σφολιάτες & Αλμυρά', burgers: 'Burgers & Γρήγορο Γεύμα',
    koulouria: 'Κουλούρια & Πρωινό', glyka: 'Γλυκά & Ζαχαροπλαστική', kafes: 'Καφέδες',
    touftes: 'Τούρτες & Ξεχωριστές Στιγμές',
  };
  let cat = 'all', q = '';

  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function card(p) {
    const desc = p.d.length > 90 ? p.d.slice(0, 90) + '…' : p.d;
    return `<a class="card" href="./${p.c}/${p.s}.html">
      <div class="card-img"><img src="../${p.i}" alt="${esc(p.n)}" loading="lazy" width="600" height="450"></div>
      <div class="card-body"><small>${esc(CATS[p.c] || '')}</small><h3>${esc(p.n)}</h3><p>${esc(desc)}</p><b>ΔΕΣ ΤΟ ΠΡΟΪΟΝ ↗</b></div></a>`;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function render() {
    const nq = norm(q);
    const list = P.filter((p) => (cat === 'all' || p.c === cat) && (!nq || norm(p.n).includes(nq) || norm(p.d).includes(nq)));
    grid.innerHTML = list.map(card).join('');
    empty.hidden = list.length > 0;
    const url = new URL(location.href);
    if (cat !== 'all') url.searchParams.set('cat', cat); else url.searchParams.delete('cat');
    if (q) url.searchParams.set('q', q); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  }

  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => x.classList.remove('active'));
    c.classList.add('active');
    cat = c.dataset.cat;
    render();
  }));

  let t;
  search.addEventListener('input', (e) => {
    clearTimeout(t);
    t = setTimeout(() => { q = e.target.value.trim(); render(); }, 160);
  });

  // restore from URL
  const u = new URL(location.href);
  if (u.searchParams.get('cat')) {
    cat = u.searchParams.get('cat');
    chips.forEach((c) => c.classList.toggle('active', c.dataset.cat === cat));
  }
  if (u.searchParams.get('q')) { q = u.searchParams.get('q'); search.value = q; }
  render();
})();
