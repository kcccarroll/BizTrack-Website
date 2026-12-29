export type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export const messages: Record<string, string> = {
  firstName: 'Enter your first name.', lastName: 'Enter your last name.', email: 'Enter your email address.', company: 'Enter your company name.',
  teamSize: 'Choose your team size.', state: 'Choose your state.', stage: 'Choose one.', clients: 'Choose one.', start: 'Choose one.', topic: 'Choose a topic.', message: 'Write a short message.', terms: 'Check this box to continue.', phone: 'Enter your mobile phone, or uncheck the text message box.', consent: 'Tick the box so we can reply to you.',
};

export function problem(el: Field): string {
  if (el instanceof HTMLInputElement && el.type === 'checkbox') return el.required && !el.checked ? messages[el.name] : '';
  const value = el.value.trim();
  if (!value) return el.required ? messages[el.name] ?? 'Fill in this field.' : '';
  if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Enter an email address like name@company.com.';
  if (el.type === 'tel' && value.replace(/\D/g, '').length < 10) return 'Enter a phone number with area code, or leave this empty.';
  return '';
}

export function show(target: Element, box: Element, id: string, text: string) {
  box.querySelector('.err')?.remove();
  const others = (target.getAttribute('aria-describedby') ?? '').split(' ').filter((x) => x && x !== id);
  if (text) {
    const p = document.createElement('p');
    p.className = 'err'; p.id = id; p.textContent = text;
    box.append(p);
    others.push(id);
  }
  if (text) target.setAttribute('aria-invalid', 'true'); else target.removeAttribute('aria-invalid');
  if (others.length) target.setAttribute('aria-describedby', others.join(' ')); else target.removeAttribute('aria-describedby');
}

/** The two agreement boxes (Agree.astro). Agreeing to texts needs a number to text. Returns the record to send: what was agreed, when, and the exact words shown. */
export function agreements(form: HTMLFormElement, check: (f: Field) => boolean) {
  const phone = form.querySelector<HTMLInputElement>('[name=phone]')!, texts = form.querySelector<HTMLInputElement>('[name=texts]')!;
  const at: Record<string, string> = {};
  const words = (k: string) => form.querySelector(`[data-${k}-wording]`)!.textContent!.replaceAll(' (opens in a new tab)', '');
  form.addEventListener('change', (e) => {
    const f = e.target as HTMLInputElement;
    if (f.name === 'terms' || f.name === 'texts') at[f.name] = f.checked ? new Date().toISOString() : '';
    if (f === texts) { phone.required = texts.checked; if (!texts.checked && phone.getAttribute('aria-invalid')) check(phone); }
  });
  form.addEventListener('reset', () => { phone.required = false; });
  return () => ({
    terms: { agreed: true, at: at.terms, wording: words('terms') },
    texts: texts.checked ? { agreed: true, at: at.texts, wording: words('texts') } : { agreed: false },
  });
}

export function initLeadForm(form: HTMLFormElement) {
  const msg = form.querySelector<HTMLElement>('[data-msg]')!;
  const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const kind = form.dataset.kind!;
  const fields = [...form.querySelectorAll<Field>('input,select,textarea')].filter((f) => f.name !== 'website');
  let tried = false;

  const check = (f: Field) => { const p = problem(f); show(f, f.closest('.fld')!, `${kind}-${f.name}-error`, p); return !p; };
  const agreed = agreements(form, check);
  const say = (text: string, tone = '') => { msg.className = `${msg.className.replace(/\b(ok|bad)\b/g, '').trim()} ${tone}`; msg.textContent = text; };

  // Clear an error as soon as it is fixed. New errors wait a moment after blur: a message appearing or
  // vanishing between mouse down and mouse up would move the control being clicked.
  fields.forEach((f) => {
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') && !problem(f)) check(f); });
    f.addEventListener('change', () => { if (tried) setTimeout(() => tried && check(f), 250); });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    tried = true; say('');
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { bad[0].focus(); return; }
    const data = new FormData(form);
    if (data.get('website')) return; // honeypot

    const endpoint = form.dataset.endpoint;
    if (!endpoint) { say('Your details look right, but this preview site is not connected to an inbox yet, so nothing was sent.'); return; }

    const text = (k: string) => (data.get(k) as string | null)?.trim() || undefined;
    const params = new URLSearchParams(location.search);
    const utm = Object.fromEntries([...params].filter(([k]) => k.startsWith('utm_')));
    button.disabled = true;
    try {
      const res = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemaVersion: 1, form: kind,
          contact: { firstName: text('firstName'), lastName: text('lastName'), email: text('email'), phone: text('phone'), company: text('company') },
          details: { topic: text('topic'), message: text('message') },
          consent: { contact: true, at: new Date().toISOString(), ...agreed() },
          source: { page: location.pathname, referrer: document.referrer || undefined, utm },
        }),
      });
      if (res.status === 422) { say(((await res.json()) as { error?: string }).error ?? 'Please check your message.', 'bad'); return; }
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); tried = false;
      say('Thank you. We have your details and will reply by email.', 'ok');
    } catch {
      say('Your message was not sent. Check your connection and try again.', 'bad');
    } finally { button.disabled = false; }
  });
}
