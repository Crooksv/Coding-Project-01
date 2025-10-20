//Coding Project 01
//Vincent Crooks

const q = (s, r=document) => r.querySelector(s);
const qa = (s, r=document) => Array.from(r.querySelectorAll(s));

const form = q('#form');
const tip = q('#tip');
const out = q('#feedback-display');

const errs = {
  u: q('#e-u'),
  m: q('#e-m'),
  c: q('#e-c')
};

initCounts();

function initCounts() {
  qa('[data-max]').forEach(el => {
    const id = el.id;
    const max = +el.dataset.max || 0;
    const box = q(`.count[data-for="${id}"]`);
    if (box) box.textContent = `${(el.value||'').length}/${max}`;
  });
}

form.addEventListener('input', e => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  if (!t.matches('input, textarea')) return;

  const max = +t.dataset.max || 0;
  const box = q(`.count[data-for="${t.id}"]`);
  if (box && max) {
    let len = (t.value || '').length;
    if (len > max) {
      t.value = t.value.slice(0, max);
      len = max;
    }
    box.textContent = `${len}/${max}`;
  }
  hideErr(t.id);
});

form.addEventListener('mouseover', e => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  if (!t.matches('input, textarea')) return;
  const text = t.getAttribute('data-tip');
  if (!text) return;

  tip.textContent = text;
  tip.hidden = false;
  const r = t.getBoundingClientRect();
  tip.style.left = `${r.left + window.scrollX}px`;
  tip.style.top  = `${r.bottom + window.scrollY + 8}px`;
});

form.addEventListener('mouseout', e => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  if (t.matches('input, textarea')) tip.hidden = true;
});
document.addEventListener('click', () => tip.hidden = true);

form.addEventListener('submit', e => {
  e.preventDefault();

  const name = q('#u').value.trim();
  const mail = q('#m').value.trim();
  const text = q('#c').value.trim();

  let ok = true;
  if (!name) { showErr('u', 'Enter your name.'); ok = false; }
  if (!goodEmail(mail)) { showErr('m', 'Enter a valid email.'); ok = false; }
  if (!text) { showErr('c', 'Enter a comment.'); ok = false; }

  if (!ok) return;

  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <header>
      <span class="name">${esc(name)}</span>
      <span class="email">&lt;${esc(mail)}&gt;</span>
    </header>
    <p>${esc(text)}</p>
  `;
  out.prepend(card);

  form.reset();
  initCounts();
});

form.addEventListener('click', e => e.stopPropagation());

function showErr(id, msg) {
  const el = errs[id];
  if (el) { el.textContent = msg; el.hidden = false; }
}
function hideErr(id) {
  const el = errs[id];
  if (el) el.hidden = true;
}
function goodEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
function esc(s) {
  return String(s)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#39;");
}
