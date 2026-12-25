/** WAI-ARIA tabs for every [data-tabs] block on the page. Safe to call more than once. */
export function initTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]:not([data-ready])').forEach((root) => {
    root.dataset.ready = '';
    const tabs = [...root.querySelectorAll<HTMLElement>('[role=tab]')];
    const pick = (t: HTMLElement, focus = false) => {
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        root.querySelector<HTMLElement>('#' + x.getAttribute('aria-controls'))!.hidden = !on;
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', (e) => {
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        pick(tabs[(to + tabs.length) % tabs.length], true);
      });
    });
  });
}
