// Interakcje strony PION: wjazdy bloków, liczniki, poziomica, kalkulator,
// filtry realizacji, suwak przed/po, formularz wyceny.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n: number) => new Intl.NumberFormat('pl-PL').format(n);

/* ---------- wjeżdżające bloki + poziomica ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('.reveal, [data-level]');
if (reduce || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- liczniki ---------- */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const runCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  const dur = 1200;
  const t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.round(target * eased)) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (!reduce && 'IntersectionObserver' in window) {
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          runCounter(e.target as HTMLElement);
          cio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = '0' + (el.dataset.suffix ?? '');
    cio.observe(el);
  });
}

/* ---------- kalkulator ---------- */
type CalcType = { id: string; label: string; area: string; min: number; max: number; def: number; rates: Record<string, [number, number]> };
type CalcData = { standards: { id: string; label: string }[]; types: CalcType[] };

const calc = document.querySelector<HTMLFormElement>('[data-calc]');
let lastCalc: { type: string; area: number; text: string } | null = null;

if (calc) {
  const data: CalcData = JSON.parse(calc.dataset.calc!);
  const range = calc.querySelector<HTMLInputElement>('#calc-area-range')!;
  const numIn = calc.querySelector<HTMLInputElement>('#calc-area')!;
  const lo = calc.querySelector<HTMLElement>('[data-calc-lo]')!;
  const hi = calc.querySelector<HTMLElement>('[data-calc-hi]')!;
  const per = calc.querySelector<HTMLElement>('[data-calc-per]')!;
  const unit = calc.querySelector<HTMLElement>('[data-calc-unit]')!;
  const minEl = calc.querySelector<HTMLElement>('[data-calc-min]')!;
  const maxEl = calc.querySelector<HTMLElement>('[data-calc-max]')!;
  const round = (n: number) => Math.round(n / 100) * 100;

  const getType = () => data.types.find((t) => t.id === (calc.querySelector<HTMLInputElement>('input[name="typ"]:checked')?.value))!;
  const getStd = () => data.standards.find((s) => s.id === (calc.querySelector<HTMLInputElement>('input[name="standard"]:checked')?.value))!;

  const setFill = () => {
    const p = ((Number(range.value) - Number(range.min)) / (Number(range.max) - Number(range.min))) * 100;
    range.style.setProperty('--fill', `${p}%`);
  };

  const update = () => {
    const t = getType();
    const s = getStd();
    let area = Math.round(Number(numIn.value));
    if (!Number.isFinite(area) || area <= 0) area = t.min;
    const clamped = Math.min(t.max, Math.max(t.min, area));
    range.value = String(clamped);
    setFill();
    const [rLo, rHi] = t.rates[s.id];
    const vLo = round(rLo * area);
    const vHi = round(rHi * area);
    lo.textContent = `${fmt(vLo)} zł`;
    hi.textContent = `${fmt(vHi)} zł`;
    per.textContent = `${fmt(rLo)}–${fmt(rHi)} zł/m² · ${t.label.toLowerCase()} · ${area} m² · standard ${s.label.toLowerCase()}`;
    lastCalc = {
      type: t.id,
      area,
      text: `${t.label}, ${area} m², standard ${s.label.toLowerCase()}: ok. ${fmt(vLo)}–${fmt(vHi)} zł`,
    };
  };

  const applyType = (keepArea = false) => {
    const t = getType();
    unit.textContent = `(${t.area})`;
    range.min = numIn.min = String(t.min);
    range.max = numIn.max = String(t.max);
    minEl.textContent = String(t.min);
    maxEl.textContent = String(t.max);
    if (!keepArea) numIn.value = range.value = String(t.def);
    update();
  };

  calc.querySelectorAll('input[name="typ"]').forEach((r) => r.addEventListener('change', () => applyType()));
  calc.querySelectorAll('input[name="standard"]').forEach((r) => r.addEventListener('change', update));
  range.addEventListener('input', () => {
    numIn.value = range.value;
    update();
  });
  numIn.addEventListener('input', update);
  numIn.addEventListener('change', () => {
    const t = getType();
    const v = Math.min(t.max, Math.max(t.min, Math.round(Number(numIn.value)) || t.def));
    numIn.value = String(v);
    update();
  });

  // „Policz koszt” z kafla usługi – ustawia rodzaj prac
  document.querySelectorAll<HTMLAnchorElement>('[data-pick]').forEach((a) =>
    a.addEventListener('click', () => {
      const radio = calc.querySelector<HTMLInputElement>(`input[name="typ"][value="${a.dataset.pick}"]`);
      if (radio) {
        radio.checked = true;
        applyType();
      }
    }),
  );

  // przeniesienie wyniku do formularza
  calc.querySelector('[data-calc-send]')?.addEventListener('click', () => {
    update();
    const form = document.querySelector<HTMLFormElement>('[data-quote-form]');
    if (!form || !lastCalc) return;
    const sel = form.querySelector<HTMLSelectElement>('[data-form-type]');
    const area = form.querySelector<HTMLInputElement>('[data-form-area]');
    const hidden = form.querySelector<HTMLInputElement>('[data-calc-field]');
    const info = form.querySelector<HTMLElement>('[data-calc-info]');
    const infoText = form.querySelector<HTMLElement>('[data-calc-info-text]');
    if (sel) sel.value = lastCalc.type;
    if (area) area.value = String(lastCalc.area);
    if (hidden) hidden.value = lastCalc.text;
    if (info && infoText) {
      infoText.textContent = lastCalc.text;
      info.hidden = false;
    }
    document.getElementById('wycena')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => form.querySelector<HTMLInputElement>('#f-name')?.focus({ preventScroll: true }), reduce ? 0 : 600);
  });

  applyType(true);
}

/* ---------- filtry realizacji ---------- */
const filters = document.querySelector<HTMLElement>('[data-filters]');
if (filters) {
  const cards = document.querySelectorAll<HTMLElement>('[data-projects] [data-cat]');
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  filters.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter!;
      filters.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      cards.forEach((c) => {
        const show = f === 'all' || c.dataset.cat === f;
        c.hidden = !show;
        if (show) shown++;
      });
      if (status) status.textContent = `Pokazano realizacje: ${shown}`;
    }),
  );
}

/* ---------- suwak przed/po ---------- */
document.querySelectorAll<HTMLElement>('.ba').forEach((ba) => {
  const input = ba.querySelector<HTMLInputElement>('.ba-range');
  input?.addEventListener('input', () => ba.style.setProperty('--pos', `${input.value}%`));
});

/* ---------- formularz wyceny ---------- */
const form = document.querySelector<HTMLFormElement>('[data-quote-form]');
if (form) {
  const statusEl = form.querySelector<HTMLElement>('[data-form-status]')!;
  const phone = form.dataset.phone ?? '';
  const files = form.querySelector<HTMLInputElement>('[data-files]');
  const fileList = form.querySelector<HTMLElement>('[data-file-list]');

  files?.addEventListener('change', () => {
    if (!fileList) return;
    const list = Array.from(files.files ?? []).slice(0, 5);
    fileList.innerHTML = '';
    list.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f.name;
      fileList.appendChild(li);
    });
  });

  const checks: [string, (el: HTMLInputElement) => boolean][] = [
    ['f-name', (el) => el.value.trim().length > 1],
    ['f-phone', (el) => el.value.replace(/\D/g, '').length >= 9],
    ['f-email', (el) => !el.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())],
    ['f-rodo', (el) => el.checked],
  ];

  const validate = () => {
    let first: HTMLInputElement | null = null;
    checks.forEach(([id, ok]) => {
      const el = form.querySelector<HTMLInputElement>(`#${id}`)!;
      const err = form.querySelector<HTMLElement>(`#${id}-err`);
      const valid = ok(el);
      el.setAttribute('aria-invalid', String(!valid));
      if (err) {
        err.hidden = valid;
        if (!valid) el.setAttribute('aria-describedby', `${id}-err`);
        else el.removeAttribute('aria-describedby');
      }
      if (!valid && !first) first = el;
    });
    return first as HTMLInputElement | null;
  };

  const showStatus = (html: string) => {
    statusEl.innerHTML = html;
    statusEl.hidden = false;
    statusEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad) {
      bad.focus();
      return;
    }
    const tel = `<a href="tel:${phone.replace(/\s/g, '')}">${phone}</a>`;

    if (form.dataset.demo === 'true') {
      showStatus(`<strong>To jest wersja demo</strong>Formularz niczego nie wysłał. W prawdziwej stronie zapytanie trafi od razu do biura. Zadzwoń: ${tel}.`);
      return;
    }

    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      const fd = new FormData(form);
      fd.delete('zdjecia'); // darmowy plan Web3Forms nie przyjmuje załączników
      const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      form.reset();
      fileList && (fileList.innerHTML = '');
      showStatus(`<strong>Dziękujemy, mamy Twoje zapytanie</strong>Oddzwonimy w ciągu 24 godzin w dni robocze. Zdjęcia możesz wysłać mailem w odpowiedzi na nasz kontakt. Pilne? ${tel}.`);
    } catch {
      showStatus(`<strong>Nie udało się wysłać</strong>Spróbuj ponownie albo zadzwoń: ${tel}.`);
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}
