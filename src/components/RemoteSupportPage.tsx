import { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/siteData';
import { buttonClass, WhatsAppButton } from './Button';

type SosCategory = 'win' | 'mac' | 'android';

const PACKAGE_ENDPOINT = '/sos/archivo';
let autoDownloadStarted = false;

const PLATFORM_LABEL: Record<SosCategory, string> = {
  win: 'Windows',
  mac: 'Mac',
  android: 'Android',
};

function detectCategory(): SosCategory | null {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Mac/i.test(ua)) return 'mac';
  if (/Win/i.test(ua)) return 'win';
  return null;
}

async function requestDownloadUrl(category: SosCategory): Promise<string> {
  const response = await fetch(PACKAGE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ category }),
  });
  if (!response.ok) {
    throw new Error('download-unavailable');
  }
  const payload = (await response.json()) as {
    data?: { cache_url?: string; backup_url?: string };
  };
  const url = payload.data?.cache_url || payload.data?.backup_url;
  if (!url) {
    throw new Error('download-unavailable');
  }
  return url;
}

export function RemoteSupportPage() {
  const [status, setStatus] = useState('Preparando la descarga…');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const startDownload = async (category: SosCategory) => {
    setBusy(true);
    setError(null);
    setStatus(`Descargando la versión para ${PLATFORM_LABEL[category]}…`);
    try {
      const url = await requestDownloadUrl(category);
      window.location.assign(url);
      setStatus(
        `Si la descarga no empieza, pulsa otra vez el botón de ${PLATFORM_LABEL[category]}.`
      );
    } catch {
      setError(
        'No hemos podido preparar la descarga. Prueba de nuevo o escríbenos por WhatsApp y te ayudamos.'
      );
      setStatus('La descarga no ha empezado.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (autoDownloadStarted) return;
    autoDownloadStarted = true;
    const category = detectCategory();
    if (!category) {
      setStatus('Elige tu sistema para descargar el programa de soporte.');
      return;
    }
    void startDownload(category);
  }, []);

  return (
    <section className="py-10 md:py-16 bg-white" aria-labelledby="soporte-remoto-heading">
      <div className="max-w-[760px] mx-auto px-5 md:px-8">
        <div className="overflow-hidden rounded-[28px] bg-[#F8FAFC] shadow-[inset_0_0_0_1px_#E2E8F0]">
          <img
            src="/soporte-remoto-banner.png"
            alt="Informática de la Sierra. www.idsierra.net · 616 99 17 41"
            width={1280}
            height={400}
            className="block w-full h-auto"
          />
          <div className="p-6 md:p-9 space-y-6">
            <div className="space-y-3">
              <h1
                id="soporte-remoto-heading"
                className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]"
              >
                Descarga el soporte remoto
              </h1>
              <p className="text-base text-[#334155] leading-relaxed" aria-live="polite">
                {status}
              </p>
              {error && (
                <p className="text-base text-[#9F1239] leading-relaxed" role="alert">
                  {error}
                </p>
              )}
            </div>

            <ol className="space-y-4 text-base text-[#334155] m-0 p-0 list-none">
              <li className="flex items-start gap-3.5 leading-relaxed">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-display text-[15px] font-extrabold shrink-0 bg-[#2563EB]">
                  1
                </span>
                <span className="pt-1">
                  Descarga el programa. Si no empieza sola, elige tu sistema:
                  <span className="mt-3 flex flex-wrap gap-3">
                    {(['win', 'mac', 'android'] as const).map((category) => (
                      <button
                        key={category}
                        type="button"
                        disabled={busy}
                        onClick={() => void startDownload(category)}
                        className={buttonClass({ kind: 'outline', size: 'md' })}
                      >
                        Descargar para {PLATFORM_LABEL[category]}
                      </button>
                    ))}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3.5 leading-relaxed">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-display text-[15px] font-extrabold shrink-0 bg-[#047857]">
                  2
                </span>
                <span className="pt-1">
                  Abre el archivo descargado. Suele estar en la carpeta Descargas. No hace falta
                  instalar nada de forma permanente.
                </span>
              </li>
              <li className="flex items-start gap-3.5 leading-relaxed">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-display text-[15px] font-extrabold shrink-0 bg-[#0F172A]">
                  3
                </span>
                <span className="pt-1">
                  Dinos el código de 9 dígitos por teléfono o WhatsApp al{' '}
                  <a className="font-bold text-[#0F172A]" href={BUSINESS_INFO.phoneHref}>
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  . Verás en pantalla todo lo que hacemos.
                </span>
              </li>
            </ol>

            <p className="text-[15px] text-[#334155] leading-relaxed">
              Cuando ya no necesites asistencia, cierra el programa. Así tu ordenador no podrá ser
              accedido en remoto hasta que vuelvas a abrirlo y des permiso.
            </p>

            <WhatsAppButton
              href="https://wa.me/34616991741?text=Hola%20Inform%C3%A1tica%20de%20la%20Sierra%2C%20necesito%20soporte%20remoto."
              size="md"
            >
              Pedir ayuda por WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
