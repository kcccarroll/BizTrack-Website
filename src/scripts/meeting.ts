type Day = { day: string; times: string[] };
const clock = (t: string) => { const [h, m] = t.split(':').map(Number) as [number, number]; return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const say = (day: string, o: Intl.DateTimeFormatOptions) => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { ...o, timeZone: 'UTC' });

/** The WhiteLabel form. The button opens once every box is filled in; then the calendar shows times that are really open. */
export function initMeeting(form: HTMLFormElement) {
  const $ = <T extends HTMLElement>(s: string, at: ParentNode = document) => at.querySelector<T>(s)!, open = $<HTMLButtonElement>('[data-open]', form), err = $('[data-err]', form), box = $<HTMLDialogElement>('[data-meet]'), days = $('[data-days]', box), times = $('[data-times]', box), sure = $<HTMLInputElement>('[data-sure]', box), reserve = $<HTMLButtonElement>('[data-reserve]', box), merr = $('[data-merr]', box), texts = form.elements.namedItem('texts') as HTMLInputElement;
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input[required], select[required]')], endpoint = form.dataset.endpoint ?? ''; let free: Day[] = [], month = '', day = '', time = '', agreedAt = '';
  const good = (f: HTMLInputElement | HTMLSelectElement) => { const v = f.value.trim(); return f.name === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) : f.name === 'phone' ? v.replace(/\D/g, '').length >= 10 : f.name === 'zip' ? /^\d{5}(-\d{4})?$/.test(v) : !!v; };
  const ready = () => { open.disabled = !fields.every(good); };
  form.addEventListener('input', ready); form.addEventListener('change', ready); ready();
  texts.addEventListener('change', () => { agreedAt = texts.checked ? new Date().toISOString() : ''; });
  // Once someone leaves a box that is not right, it is marked, so they can see why the button is still off.
  fields.forEach((f) => { f.addEventListener('blur', () => { if (f.value.trim()) f.setAttribute('aria-invalid', String(!good(f))); }); f.addEventListener('input', () => { if (good(f)) f.removeAttribute('aria-invalid'); }); });
  form.addEventListener('submit', (e) => { e.preventDefault(); if (!open.disabled) void start(); });

  const can = () => { reserve.disabled = !(day && time && sure.checked); };
  const drawTimes = () => { times.replaceChildren(...(free.find((d) => d.day === day)?.times ?? []).map((t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = clock(t); b.setAttribute('aria-pressed', String(t === time)); b.onclick = () => { time = t; merr.textContent = ''; drawTimes(); can(); }; return b; })); $('[data-when]', box).textContent = day ? say(day, { weekday: 'long', month: 'long', day: 'numeric' }) : 'Choose A Day'; };
  const step = (m: string, n: number) => { const [y, k] = m.split('-').map(Number) as [number, number]; return new Date(Date.UTC(y, k - 1 + n, 1)).toISOString().slice(0, 7); };
  const draw = () => {
    const first = new Date(`${month}-01T00:00:00Z`), size = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate(); $('[data-month]', box).textContent = say(`${month}-01`, { month: 'long', year: 'numeric' });
    $<HTMLButtonElement>('[data-prev]', box).disabled = month <= free[0]!.day.slice(0, 7); $<HTMLButtonElement>('[data-next]', box).disabled = month >= free.at(-1)!.day.slice(0, 7);
    days.replaceChildren(...Array.from({ length: first.getUTCDay() }, () => document.createElement('span')), ...Array.from({ length: size }, (_, i) => { const d = `${month}-${String(i + 1).padStart(2, '0')}`, on = free.some((x) => x.day === d), el = document.createElement(on ? 'button' : 'span'); el.textContent = String(i + 1); if (on) { (el as HTMLButtonElement).type = 'button'; el.setAttribute('aria-label', say(d, { weekday: 'long', month: 'long', day: 'numeric' })); el.setAttribute('aria-pressed', String(d === day)); el.onclick = () => { day = d; time = ''; draw(); drawTimes(); can(); }; } return el; }));
  };
  const load = async () => { const r = await fetch(endpoint, { headers: { accept: 'application/json' } }); if (!r.ok) throw new Error('times'); free = ((await r.json()) as { days: Day[] }).days; };
  async function start() {
    err.textContent = ''; if ((form.elements.namedItem('fax') as HTMLInputElement).value) return; open.disabled = true;
    try { if (!endpoint) throw new Error('off'); await load(); } catch { err.textContent = 'We could not load the calendar. Please try again, or call us at (800) 674-9027.'; ready(); return; }
    ready(); if (!free.length) { err.textContent = 'There are no open times right now. Please call us at (800) 674-9027.'; return; }
    if (!free.some((d) => d.day === day)) { day = free[0]!.day; time = ''; } month = day.slice(0, 7); draw(); drawTimes(); can(); box.showModal();
  }
  open.addEventListener('click', () => void start()); sure.addEventListener('change', can);
  $('[data-prev]', box).addEventListener('click', () => { month = step(month, -1); draw(); }); $('[data-next]', box).addEventListener('click', () => { month = step(month, 1); draw(); });
  $('[data-close]', box).addEventListener('click', () => box.close()); box.addEventListener('click', (e) => { if (e.target === box) box.close(); });

  const referrer = () => { try { const x = JSON.parse(localStorage.getItem('bt-ref') ?? 'null') as { r: string; at: number } | null; return x && Date.now() - x.at < 60 * 864e5 ? x.r : undefined; } catch { return undefined; } };
  reserve.addEventListener('click', async () => {
    const f = new FormData(form), v = (k: string) => String(f.get(k) ?? '').trim(); reserve.disabled = true; reserve.textContent = 'Reserving…'; merr.textContent = '';
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ schemaVersion: 1, form: 'white-label', ref: referrer(), contact: { firstName: v('firstName'), lastName: v('lastName'), email: v('email'), phone: v('phone'), city: v('city'), state: v('state'), zip: v('zip'), company: v('company') }, details: { day, time, website: v('site'), clientsPerMonth: v('count'), specialization: v('kind'), instagram: v('instagram') }, consent: { investment: sure.checked, texts: texts.checked ? { agreed: true, at: agreedAt, wording: $('[data-texts]', form).textContent } : { agreed: false } } }) });
      if (!r.ok) { const { error } = (await r.json().catch(() => ({}))) as { error?: string }; merr.textContent = error ?? 'Something went wrong. Please try again.'; if (/just taken/.test(error ?? '')) { await load().catch(() => {}); time = ''; if (free.length) { if (!free.some((d) => d.day === day)) day = free[0]!.day; draw(); drawTimes(); } } return; }
      $('[data-pick]', box).hidden = true; const done = $('[data-done]', box); $('[data-booked]', done).textContent = `${say(day, { weekday: 'long', month: 'long', day: 'numeric' })} at ${clock(time)} Central Time.`; done.hidden = false; done.focus(); form.reset(); ready();
    } catch { merr.textContent = 'We could not reach our calendar. Please try again.'; } finally { reserve.textContent = 'Reserve My Consultation'; can(); }
  });
}
