import { agreements, problem, show, type Field } from './lead-form';

const KEY = 'enroll-draft';
const serviceNames: Record<string, string> = { 'credit-repair': 'Credit Repair', 'business-funding': 'Business Funding', both: 'Credit Repair and Business Funding' };
const groupError: Record<string, string> = { service: 'Choose what you want to run.', plan: 'Choose a plan.', stage: 'Choose where you are today.', teamSize: 'Choose your team size.', clients: 'Choose how many clients you have.' };
const confetti = ['#1f6bff', '#8a2bff', '#f0179f', '#ff8a1f', '#ffd21a', '#0fb868', '#00bdff'];

/** A quick burst of confetti from the middle of an element. Skipped when motion is turned off. */
function burst(from: Element, count: number) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = from.getBoundingClientRect(), box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;z-index:90;pointer-events:none`;
  document.body.append(box);
  const flights = Array.from({ length: count }, (_, i) => {
    const bit = document.createElement('i'), size = 7 + Math.random() * 7, angle = Math.random() * Math.PI * 2, far = 70 + Math.random() * (count > 60 ? 330 : 150);
    bit.style.cssText = `position:absolute;width:${size}px;height:${size * (i % 3 ? 0.55 : 1)}px;border-radius:${i % 3 ? 2 : 50}${i % 3 ? 'px' : '%'};background:${confetti[i % confetti.length]}`;
    box.append(bit);
    const x = Math.cos(angle) * far, y = Math.sin(angle) * far - 60;
    return bit.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(${x}px,${y}px) rotate(${angle * 200}deg)`, opacity: 1, offset: 0.55 }, { transform: `translate(${x * 1.15}px,${y + 190}px) rotate(${angle * 420}deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' }).finished;
  });
  void Promise.allSettled(flights).then(() => box.remove());
}

/** The referral code from a link opened in the last 60 days. */
function referrer(): string | undefined { try { const x = JSON.parse(localStorage.getItem('bt-ref') ?? 'null') as { r: string; at: number } | null; return x && Date.now() - x.at < 60 * 864e5 ? x.r : undefined; } catch { return undefined; } }

export function initEnroll(root: HTMLElement) {
  // WhiteLabel is by appointment, so an old link to it goes to its own page.
  if (new URLSearchParams(location.search).get('plan') === 'white-label') { location.replace('/white-label/'); return; }
  const form = root.querySelector<HTMLFormElement>('[data-form]')!;
  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const nav = [...root.querySelectorAll<HTMLElement>('[data-nav]')];
  const msg = form.querySelector<HTMLElement>('[data-msg]')!;
  const send = form.querySelector<HTMLButtonElement>('[data-send]')!;
  let at = 0;
  let reached = 0;

  const val = (k: string) => (new FormData(form).get(k) as string | null)?.trim() ?? '';
  const vals = (k: string) => new FormData(form).getAll(k) as string[];
  const fieldsOf = (s: HTMLElement) => [...s.querySelectorAll<Field>('input,select,textarea')].filter((f) => f.type !== 'radio');
  const errId = (f: Field) => `e-${f.name}-error`;
  const check = (f: Field) => { const p = problem(f); show(f, f.closest('.fld')!, errId(f), p); return !p; };
  const checkGroup = (g: HTMLElement) => {
    const ok = !!g.querySelector(':checked');
    show(g, g, `e-${g.dataset.group}-error`, ok ? '' : groupError[g.dataset.group!]);
    g.removeAttribute('aria-invalid');
    return ok;
  };
  const say = (text: string, bad = false) => { msg.textContent = text; msg.classList.toggle('bad', bad); };

  /** Drafts stay in this browser tab only, so a refresh does not lose the answers. Agreements are never saved: they must be ticked by the person. */
  const save = () => {
    try {
      const d: Record<string, string[]> = {};
      new FormData(form).forEach((v, k) => { if (!['fax', 'consent', 'terms', 'texts'].includes(k)) (d[k] ??= []).push(String(v)); });
      sessionStorage.setItem(KEY, JSON.stringify(d));
    } catch { /* storage is optional */ }
  };
  const restore = () => {
    try {
      const d = JSON.parse(sessionStorage.getItem(KEY) ?? '{}') as Record<string, string[]>;
      form.querySelectorAll<Field>('input,select').forEach((f) => {
        const v = d[f.name];
        if (!v) return;
        if (f instanceof HTMLInputElement && /radio|checkbox/.test(f.type)) f.checked = v.includes(f.value);
        else f.value = v[0];
      });
    } catch { /* ignore a damaged draft */ }
  };

  /** Capital letter on every word of our own wording. Never used on what the person typed. */
  const caps = (t: string) => t.replace(/(^|\s)([a-z])/g, (_, a, b) => a + b.toUpperCase());
  const summary = () => {
    const rows: [string, string, string][] = [
      ['You', [`${val('firstName')} ${val('lastName')}`, val('email'), val('phone')].filter(Boolean).join('\n'), 'you'],
      ['Business', [val('company'), val('state'), caps(val('stage')), val('site')].filter(Boolean).join('\n'), 'business'],
      ['Services', caps(serviceNames[val('service')] ?? ''), 'services'],
      ['Setup', [`Team: ${caps(val('teamSize'))}`, `Active Clients: ${caps(val('clients'))}`, val('current') && `Using Now: ${val('current')}`, vals('needs').length ? `Help With: ${caps(vals('needs').join(', '))}` : ''].filter(Boolean).join('\n'), 'setup'],
      ['Plan', form.querySelector<HTMLInputElement>('[name=plan]:checked')?.dataset.label ?? '', 'plan'],
    ];
    form.querySelector('p[data-cost]')!.textContent = form.querySelector<HTMLInputElement>('[name=plan]:checked')?.dataset.cost ?? '';
    const dl = form.querySelector('[data-summary]')!;
    dl.replaceChildren(...rows.map(([t, d, id]) => {
      const div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'), edit = document.createElement('dd'), b = document.createElement('button');
      dt.textContent = t; dd.textContent = d; b.type = 'button'; b.textContent = 'Edit'; b.setAttribute('aria-label', `Edit ${t.toLowerCase()}`);
      b.addEventListener('click', () => go(steps.findIndex((s) => s.dataset.step === id)));
      edit.append(b);
      div.append(form.querySelector<HTMLTemplateElement>(`template[data-icon="${id}"]`)!.content.cloneNode(true), dt, dd, edit);
      return div;
    }));
  };

  const render = (i: number, focus = true) => {
    const fresh = i > reached;
    at = i; reached = Math.max(reached, i);
    steps.forEach((s, k) => { s.hidden = k !== i; });
    nav.forEach((n, k) => { n.classList.toggle('done', k < i); if (k === i) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current'); });
    root.querySelector('[data-count]')!.textContent = `Step ${i + 1} of ${steps.length}`;
    say('');
    if (steps[i].dataset.step === 'review') summary();
    if (focus) { scrollTo({ top: 0 }); steps[i].querySelector<HTMLElement>('h2')!.focus({ preventScroll: true }); }
    if (fresh) burst(steps[i].querySelector('h2')!, 36);
  };
  const go = (i: number) => { history.pushState({ enroll: i }, ''); render(i); };

  const valid = (s: HTMLElement) => {
    const bad = fieldsOf(s).filter((f) => !check(f));
    const groups = [...s.querySelectorAll<HTMLElement>('[data-group]')].filter((g) => !checkGroup(g));
    (bad[0] ?? groups[0]?.querySelector('input'))?.focus();
    return !bad.length && !groups.length;
  };

  restore();
  const agreed = agreements(form, check);
  // Choices made on another page arrive as ?plan= and ?service=
  const query = new URLSearchParams(location.search);
  form.querySelectorAll<HTMLInputElement>('[name=plan],[name=service]').forEach((r) => { if (r.value === query.get(r.name)) r.checked = true; });
  history.replaceState({ enroll: 0 }, '');
  addEventListener('popstate', (e) => { const i = (e.state as { enroll?: number } | null)?.enroll; if (i !== undefined && i <= reached && !root.dataset.finished) render(i); });
  form.addEventListener('input', (e) => {
    const f = e.target as Field;
    if (f.type !== 'radio' && f.getAttribute('aria-invalid') && !problem(f)) check(f);
    save();
  });
  form.addEventListener('change', (e) => { const g = (e.target as Element).closest<HTMLElement>('[data-group]'); if (g) checkGroup(g); save(); });
  form.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-back]')) go(at - 1); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!valid(steps[at])) return;
    if (at < steps.length - 1) { go(at + 1); return; }
    // Editing an earlier step and coming back must not skip anything.
    const gap = steps.findIndex((s) => !valid(s));
    if (gap >= 0) { go(gap); valid(steps[gap]); return; }
    if (val('fax')) return;

    const endpoint = root.dataset.endpoint;
    if (!endpoint) { say('Everything looks good, but enrollment is not switched on yet, so nothing was sent.'); return; }
    const opt = (k: string) => val(k) || undefined;
    send.disabled = true; say('Sending your details…');
    try {
      const res = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemaVersion: 1, form: 'enrollment', ref: referrer(),
          contact: { firstName: val('firstName'), lastName: val('lastName'), email: val('email'), phone: opt('phone'), company: val('company') },
          details: { state: val('state'), stage: val('stage'), website: opt('site'), services: val('service') === 'both' ? ['credit-repair', 'business-funding'] : [val('service')], teamSize: val('teamSize'), activeClients: val('clients'), currentSoftware: opt('current'), needs: vals('needs'), plan: val('plan') },
          consent: {
            contact: true, at: new Date().toISOString(),
            ...agreed(),
          },
          source: { page: location.pathname, referrer: document.referrer || undefined, utm: Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith('utm_'))) },
        }),
      });
      if (res.status === 422) { say(((await res.json()) as { error?: string }).error ?? 'Please check your answers.', true); return; }
      if (!res.ok) throw new Error(String(res.status));
      // With payments on, the next page is the last step in the CRM: a card and a password. The account opens the moment it is finished.
      const { pay } = (await res.json().catch(() => ({}))) as { pay?: string };
      if (pay && /^https:\/\/(app|portal)\.biztrack\.com\/join\//.test(pay)) { say('Opening the last step…'); try { sessionStorage.removeItem(KEY); } catch { /* fine */ } location.href = pay; return; }
      root.dataset.finished = '';
      const done = form.querySelector<HTMLElement>('[data-done]')!;
      done.querySelector('[data-name]')!.textContent = `, ${val('firstName')}`;
      steps[at].hidden = true; done.hidden = false; say('');
      nav.forEach((n) => { n.classList.add('done'); n.removeAttribute('aria-current'); });
      root.querySelector('[data-count]')!.textContent = 'All done';
      try { sessionStorage.removeItem(KEY); } catch { /* fine */ }
      scrollTo({ top: 0 }); done.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
      burst(done.querySelector('.big')!, 140);
    } catch {
      say('Your enrollment was not sent. Check your connection and try again. Your answers are still here.', true);
    } finally { send.disabled = false; }
  });
}
