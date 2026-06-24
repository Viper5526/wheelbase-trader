// ============================================================
//  WHEELBASE TRADER — Shared JS
// ============================================================

// Render a grid of listing cards into a container by id
function renderGrid(containerId, listings) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!listings || listings.length === 0) {
    el.innerHTML = '<div class="no-listings"><div style="font-size:3rem">🔍</div><p>No listings found. Try adjusting your filters.</p></div>';
    return;
  }
  el.innerHTML = listings.map(l => buildCard(l)).join('');
}

function buildCard(l) {
  const img = l.images && l.images[0]
    ? `<img src="${l.images[0]}" alt="${l.year} ${l.make} ${l.model}" loading="lazy" onerror="this.style.display='none';this.parentNode.style.background='#1a1a2e'">`
    : `<div style="width:100%;height:100%;background:#1a1a2e;"></div>`;

  const badges = [];
  if (l.featured) badges.push('<span class="badge badge-featured">Featured</span>');
  if (l.condition === 'New') badges.push('<span class="badge badge-new">New</span>');
  if (l.type === 'evs') badges.push('<span class="badge badge-ev">EV</span>');
  if (l.type === 'avs') badges.push('<span class="badge badge-av">AV</span>');
  if (l.type === 'rvs') badges.push('<span class="badge badge-rv">RV</span>');
  if (l.sellerType === 'dealer') badges.push('<span class="badge badge-dealer">Dealer</span>');

  const goodDeal = l.msrp && l.price < l.msrp * 0.93;
  const savings = l.msrp && l.price < l.msrp ? ` <span class="good-deal">Great Deal</span>` : '';

  const specs = [];
  if (l.mileage !== undefined) specs.push(`<span class="spec-item">🛣 ${formatMileage(l.mileage)}</span>`);
  if (l.range) specs.push(`<span class="spec-item">⚡ ${l.range}</span>`);
  if (l.mpg) specs.push(`<span class="spec-item">⛽ ${l.mpg} mpg</span>`);
  if (l.engine) specs.push(`<span class="spec-item">🔧 ${l.engine}</span>`);
  if (l.autonomyLevel) specs.push(`<span class="spec-item">🤖 ${l.autonomyLevel}</span>`);

  return `
    <div class="listing-card" onclick="window.location.href='detail.html?id=${l.id}'">
      <div class="card-img">
        ${img}
        <div class="card-badges">${badges.join('')}</div>
        <button class="card-save" onclick="toggleSave(event, ${l.id})" id="save-${l.id}" title="Save listing">♡</button>
      </div>
      <div class="card-body">
        <div class="card-type">${getTypeMeta(l.type).icon} ${l.typeName}</div>
        <div class="card-title">${l.year} ${l.make} ${l.model}</div>
        <div class="card-price">${formatPrice(l.price)}${savings}</div>
        <div class="card-specs">${specs.slice(0,3).join('')}</div>
        <div class="card-footer">
          <span class="card-location">📍 ${l.location}</span>
          <span class="card-seller">${l.sellerType === 'dealer' ? '🏪' : '👤'} ${l.seller}</span>
        </div>
      </div>
    </div>`;
}

function toggleSave(e, id) {
  e.stopPropagation();
  const btn = document.getElementById('save-' + id);
  if (!btn) return;
  const saved = btn.classList.toggle('saved');
  btn.textContent = saved ? '♥' : '♡';
  btn.title = saved ? 'Saved' : 'Save listing';
}

// Active nav link highlight
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop();
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type') || '';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href.includes(path) && href.includes(type)) {
      a.classList.add('active');
    }
  });
});
