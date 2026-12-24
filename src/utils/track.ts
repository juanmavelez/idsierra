let lastPath: string | null = null;

function send(params: Record<string, string>) {
  if (!import.meta.env.PROD) return;
  navigator.sendBeacon(`/e?${new URLSearchParams(params)}`);
}

export function trackPageView() {
  const path = window.location.pathname;
  if (path === lastPath) return;

  const params: Record<string, string> = { t: 'pv', p: path };
  if (lastPath === null) {
    const source = document.referrer ? new URL(document.referrer).hostname : '';
    params.r = source === window.location.hostname ? '' : source;
  }
  lastPath = path;
  send(params);
}

function contactKind(href: string): string | null {
  if (href.startsWith('tel:')) return 'tel';
  if (href.startsWith('mailto:')) return 'mail';
  if (href.startsWith('https://wa.me/')) return 'wa';
  return null;
}

export function trackContactClicks() {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.('a[href]');
    const kind = link && contactKind(link.getAttribute('href') ?? '');
    if (kind) send({ t: kind, p: window.location.pathname });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
