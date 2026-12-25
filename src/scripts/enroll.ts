import { problem, show, type Field } from './lead-form';

const KEY = 'enroll-draft';
const serviceNames: Record<string, string> = { 'credit-repair': 'Credit Repair', 'business-funding': 'Business Funding', both: 'Credit Repair and Business Funding' };
const groupError: Record<string, string> = { service: 'Choose what you want to run.', plan: 'Choose a plan.' };

export function initEnroll(root: HTMLElement) {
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

  /** Drafts stay in this browser tab only, so a refresh does not lose the answers. */
  const save = () => {
    try {
      const d: Record<string, string[]> = {};
      new FormData(form).forEach((v, k) => { if (k !== 'fax' && k !== 'consent') (d[k] ??= []).push(String(v)); });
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

  const summary = () => {
    const rows: [string, string, string][] = [
      ['You', [`${val('firstName')} ${val('lastName')}`, val('email'), val('phone')].filter(Boolean).join('\n'), 'you'],
      ['Business', [val('company'), val('state'), val('stage'), val('site')].filter(Boolean).join('\n'), 'business'],
      ['Services', serviceNames[val('service')] ?? '', 'services'],
      ['Setup', [`Team: ${val('teamSize')}`, `Active clients: ${val('clients')}`, val('current') && `Using now: ${val('current')}`, vals('needs').length ? `Help with: ${vals('needs').join(', ')}` : ''].filter(Boolean).join('\n'), 'setup'],
      ['Plan', form.querySelector<HTMLInputElement>('[name=plan]:checked')?.dataset.label ?? '', 'plan'],
    ];
    const dl = form.querySelector('[data-summary]')!;
    dl.replaceChildren(...rows.map(([t, d, id]) => {
      const div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'), edit = document.createElement('dd'), b = document.createElement('button');
      dt.textContent = t; dd.textContent = d; b.type = 'button'; b.textContent = 'Edit'; b.setAttribute('aria-label', `Edit ${t.toLowerCase()}`);
      b.addEventListener('click', () => go(steps.findIndex((s) => s.dataset.step === id)));
      edit.append(b); div.append(dt, dd, edit);
      return div;
    }));
  };

  const render = (i: number, focus = true) => {
    at = i; reached = Math.max(reached, i);
    steps.forEach((s, k) => { s.hidden = k !== i; });
    nav.forEach((n, k) => { n.classList.toggle('done', k < i); if (k === i) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current'); });
    root.querySelector('[data-count]')!.textContent = `Step ${i + 1} of ${steps.length}`;
    root.querySelector<HTMLElement>('[data-bar]')!.style.width = `${((i + 1) / steps.length) * 100}%`;
    say('');
    if (steps[i].dataset.step === 'review') summary();
    if (focus) { scrollTo({ top: 0 }); steps[i].querySelector<HTMLElement>('h2')!.focus({ preventScroll: true }); }
  };
  const go = (i: number) => { history.pushState({ enroll: i }, ''); render(i); };

  const valid = (s: HTMLElement) => {
    const bad = fieldsOf(s).filter((f) => !check(f));
    const groups = [...s.querySelectorAll<HTMLElement>('[data-group]')].filter((g) => !checkGroup(g));
    (bad[0] ?? groups[0]?.querySelector('input'))?.focus();
    return !bad.length && !groups.length;
  };

  restore();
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
          schemaVersion: 1, form: 'enrollment',
          contact: { firstName: val('firstName'), lastName: val('lastName'), email: val('email'), phone: opt('phone'), company: val('company') },
          details: { state: val('state'), stage: val('stage'), website: opt('site'), services: val('service') === 'both' ? ['credit-repair', 'business-funding'] : [val('service')], teamSize: val('teamSize'), activeClients: val('clients'), currentSoftware: opt('current'), needs: vals('needs'), plan: val('plan') },
          consent: { contact: true, at: new Date().toISOString() },
          source: { page: location.pathname, referrer: document.referrer || undefined, utm: Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith('utm_'))) },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      root.dataset.finished = '';
      const done = form.querySelector<HTMLElement>('[data-done]')!;
      done.querySelector('[data-name]')!.textContent = `, ${val('firstName')}`;
      steps[at].hidden = true; done.hidden = false; say('');
      nav.forEach((n) => { n.classList.add('done'); n.removeAttribute('aria-current'); });
      root.querySelector('[data-count]')!.textContent = 'All done';
      try { sessionStorage.removeItem(KEY); } catch { /* fine */ }
      scrollTo({ top: 0 }); done.querySelector<HTMLElement>('h2')!.focus({ preventScroll: true });
    } catch {
      say('Your enrollment was not sent. Check your connection and try again. Your answers are still here.', true);
    } finally { send.disabled = false; }
  });
}
