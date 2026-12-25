type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const messages: Record<string, string> = {
  firstName: 'Enter your first name.', lastName: 'Enter your last name.', email: 'Enter your work email.', company: 'Enter your company name.',
  teamSize: 'Choose your team size.', topic: 'Choose a topic.', message: 'Write a short message.', consent: 'Tick the box so we can reply to you.',
};

function problem(el: Field): string {
  if (el instanceof HTMLInputElement && el.type === 'checkbox') return el.required && !el.checked ? messages[el.name] : '';
  const value = el.value.trim();
  if (!value) return el.required ? messages[el.name] ?? 'Fill in this field.' : '';
  if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Enter an email address like name@company.com.';
  if (el.type === 'tel' && value.replace(/\D/g, '').length < 10) return 'Enter a phone number with area code, or leave this empty.';
  return '';
}

function show(target: Element, box: Element, id: string, text: string) {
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

export function initLeadForm(form: HTMLFormElement) {
  const msg = form.querySelector<HTMLElement>('[data-msg]')!;
  const button = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const kind = form.dataset.kind!;
  const fields = [...form.querySelectorAll<Field>('input,select,textarea')].filter((f) => f.name !== 'website' && f.name !== 'services');
  const services = form.querySelector<HTMLElement>('[data-group=services]');
  let tried = false;

  const check = (f: Field) => { const p = problem(f); show(f, f.closest('.fld')!, `${kind}-${f.name}-error`, p); return !p; };
  const checkServices = () => {
    if (!services) return true;
    const ok = !!services.querySelector(':checked');
    show(services, services, `${kind}-services-error`, ok ? '' : 'Choose at least one.');
    services.removeAttribute('aria-invalid');
    return ok;
  };
  const say = (text: string, tone = '') => { msg.className = `${msg.className.replace(/\b(ok|bad)\b/g, '').trim()} ${tone}`; msg.textContent = text; };

  // Clear an error as soon as it is fixed. New errors wait a moment after blur: a message appearing or
  // vanishing between mouse down and mouse up would move the control being clicked.
  fields.forEach((f) => {
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') && !problem(f)) check(f); });
    f.addEventListener('change', () => { if (tried) setTimeout(() => tried && check(f), 250); });
  });
  services?.addEventListener('change', () => { if (tried) checkServices(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    tried = true; say('');
    const bad = fields.filter((f) => !check(f));
    const servicesOk = checkServices();
    if (bad.length || !servicesOk) {
      const first = [...bad, ...(servicesOk ? [] : [services!.querySelector('input')!])]
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))[0];
      first.focus();
      return;
    }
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
          details: { services: data.getAll('services'), teamSize: text('teamSize'), preferredTime: text('preferredTime'), topic: text('topic'), message: text('message') },
          consent: { contact: true, at: new Date().toISOString() },
          source: { page: location.pathname, referrer: document.referrer || undefined, utm },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset(); tried = false;
      say('Thank you. We have your details and will reply by email.', 'ok');
    } catch {
      say('Your message was not sent. Check your connection and try again.', 'bad');
    } finally { button.disabled = false; }
  });
}
