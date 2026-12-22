// Sticky nav shadow
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('mobile-menu');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.hidden = !open;
};
toggle.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Wheel of life: the first exercise of week 1.
// Areas are the examples named in the session design; the program's final list may differ.
(() => {
  const svg = document.getElementById('wheel');
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const AREAS = ['Career', 'Money', 'Health', 'Relationships', 'Family', 'Growth', 'Fun', 'Home'];
  const EXAMPLE = [6, 7, 4, 6, 3, 5, 3, 7]; // illustrative only
  const R = 150;
  const RING = R / 10;
  const STEP = 360 / AREAS.length;
  const scores = EXAMPLE.slice();
  let isExample = true;

  const el = (name, attrs = {}, parent = svg) => {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    parent.appendChild(node);
    return node;
  };
  const rad = (deg) => (deg * Math.PI) / 180;
  const start = (i) => -90 - STEP / 2 + i * STEP; // area 0 centred at the top
  const wedge = (r, i) => {
    if (r <= 0) return 'M0 0Z';
    const a0 = rad(start(i));
    const a1 = rad(start(i) + STEP);
    const p = (a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
    return `M0 0L${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}Z`;
  };

  // grid
  const grid = el('g', { class: 'grid', 'aria-hidden': 'true' });
  const fills = el('g', { 'aria-hidden': 'true' });
  for (let k = 1; k <= 10; k += 1) el('circle', { r: k * RING, class: `ring-${k}` }, grid);
  AREAS.forEach((_, i) => {
    const a = rad(start(i));
    el('line', { x1: 0, y1: 0, x2: (R * Math.cos(a)).toFixed(2), y2: (R * Math.sin(a)).toFixed(2) }, grid);
  });

  const fillPaths = AREAS.map(() => el('path', { class: 'fill' }, fills));
  const labels = AREAS.map((name, i) => {
    const mid = rad(start(i) + STEP / 2);
    const x = (R + 22) * Math.cos(mid);
    const y = (R + 22) * Math.sin(mid);
    const c = Math.cos(mid);
    const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle';
    const t = el('text', { class: 'label', x: x.toFixed(1), y: y.toFixed(1), 'text-anchor': anchor, 'dominant-baseline': 'middle', 'aria-hidden': 'true' });
    t.appendChild(document.createTextNode(`${name} `));
    const s = el('tspan', { class: 'score' }, t);
    return { t, s };
  });
  const hits = AREAS.map((name, i) => el('path', {
    class: 'hit', d: wedge(R, i), tabindex: '0', role: 'slider',
    'aria-label': name, 'aria-valuemin': '1', 'aria-valuemax': '10', 'data-i': i,
  }));

  const stateEl = document.getElementById('wheel-state');
  const readout = document.getElementById('wheel-readout');
  const clearBtn = document.getElementById('wheel-clear');

  const list = (names) => (names.length < 3 ? names.join(' and ') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);

  const render = () => {
    scores.forEach((v, i) => {
      fillPaths[i].setAttribute('d', wedge(v * RING, i));
      labels[i].s.textContent = v ? String(v) : '–';
      labels[i].t.classList.toggle('empty', !v);
      hits[i].setAttribute('aria-valuenow', String(v || 1));
      hits[i].setAttribute('aria-valuetext', v ? `${v} out of 10` : 'not scored yet');
    });
    stateEl.textContent = isExample ? 'Example scores' : 'Your wheel';
    clearBtn.hidden = !isExample;
    const unscored = scores.filter((v) => !v).length;
    if (isExample) {
      readout.textContent = '';
    } else if (unscored) {
      readout.textContent = `${unscored} of ${AREAS.length} areas left to score.`;
    } else {
      const min = Math.min(...scores);
      const flat = AREAS.filter((_, i) => scores[i] === min);
      readout.textContent = `Your wheel is flattest at ${list(flat)} (${min}). How much of that comes from work?`;
    }
  };

  const takeOver = () => {
    if (isExample) { isExample = false; scores.fill(0); }
  };
  const setScore = (i, v) => { takeOver(); scores[i] = Math.max(1, Math.min(10, v)); render(); };

  // pointer: click or drag inside an area
  const toWheel = (e) => {
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const r = Math.hypot(pt.x, pt.y);
    if (r > R + 4) return null;
    const deg = ((Math.atan2(pt.y, pt.x) * 180) / Math.PI + 90 + STEP / 2 + 360) % 360;
    return { i: Math.floor(deg / STEP) % AREAS.length, v: Math.ceil(r / RING) || 1 };
  };
  let dragging = null;
  svg.addEventListener('pointerdown', (e) => {
    const hit = toWheel(e);
    if (!hit) return;
    dragging = hit.i;
    svg.setPointerCapture(e.pointerId);
    setScore(hit.i, hit.v);
  });
  svg.addEventListener('pointermove', (e) => {
    if (dragging === null) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    setScore(dragging, Math.ceil(Math.min(Math.hypot(pt.x, pt.y), R) / RING));
  });
  const stop = () => { dragging = null; };
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);

  // keyboard
  svg.addEventListener('keydown', (e) => {
    const i = Number(e.target.dataset?.i);
    if (Number.isNaN(i)) return;
    const cur = isExample ? 0 : scores[i];
    const map = { ArrowUp: cur + 1, ArrowRight: cur + 1, ArrowDown: cur - 1, ArrowLeft: cur - 1, Home: 1, End: 10 };
    if (!(e.key in map)) return;
    e.preventDefault();
    setScore(i, map[e.key] || 1);
  });

  clearBtn.addEventListener('click', () => { takeOver(); render(); hits[0].focus(); });

  render();
})();

// Application form: sends to Formspree. The form's action attribute in index.html holds the Formspree URL.
(() => {
  const form = document.getElementById('apply-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.textContent;
  const notConnected = form.action.includes('YOUR_FORM_ID');

  const validate = () => {
    let firstInvalid = null;
    form.querySelectorAll('[required]').forEach((input) => {
      const ok = input.type === 'email' ? /^\S+@\S+\.\S+$/.test(input.value.trim()) : input.value.trim() !== '';
      input.closest('.field').classList.toggle('invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = input;
    });
    return firstInvalid;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const firstInvalid = validate();
    if (firstInvalid) {
      status.textContent = 'Add your name, a valid email, and which option sounds most like you.';
      firstInvalid.focus();
      return;
    }
    if (notConnected) {
      status.textContent = 'This form isn’t connected yet. Add your Formspree form ID in index.html (see README.md).';
      return;
    }
    // Spam trap: people never see this field, so anything in it came from a bot.
    if (form.querySelector('[name="_gotcha"]').value) return;

    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        const name = form.querySelector('[name="name"]').value.trim().split(' ')[0];
        form.classList.add('sent');
        status.textContent = `Application sent. Thank you, ${name}. We’ll be in touch soon.`;
        return;
      }
      const data = await response.json().catch(() => ({}));
      const detail = Array.isArray(data.errors) ? data.errors.map((err) => err.message).join(' ') : '';
      status.textContent = `Your application wasn’t sent. ${detail || 'Try again in a moment.'}`;
    } catch {
      status.textContent = 'Your application wasn’t sent. Check your internet connection and try again.';
    } finally {
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  });

  // "Save my webinar seat" in the webinar section pre-selects the webinar option.
  document.querySelectorAll('[data-webinar-choice]').forEach((link) => {
    link.addEventListener('click', () => {
      const radio = form.querySelector(`input[name="webinar"][value="${link.dataset.webinarChoice}"]`);
      if (radio) radio.checked = true;
      setTimeout(() => form.querySelector('[name="name"]').focus({ preventScroll: true }), 400);
    });
  });
})();
