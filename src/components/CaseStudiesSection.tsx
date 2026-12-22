import { SectionHeader } from './SectionHeader';

const CASES = [
  {
    place: 'La Navata · Galapagar',
    meta: 'Hogar · 24 h',
    title: 'Portátil con disco mecánico lento → SSD NVMe',
    description:
      'Clonación íntegra manteniendo fotografías, correo y certificado digital FNMT. Tiempo de arranque reducido de más de 2 minutos a 14 segundos.',
  },
  {
    place: 'Los Peñascales · Torrelodones',
    meta: 'Teletrabajo · 1 jornada',
    title: 'Chalet de 3 plantas sin Wi-Fi estable en despacho',
    description:
      'Tendido de cable Ethernet Cat6 entre plantas y puntos de acceso cableados para videollamadas estables sin depender de repetidores enchufables.',
  },
  {
    place: 'Polígono P-29 · Villalba',
    meta: 'Pyme 8 puestos',
    title: 'Iguala IT + Backup 3-2-1 contra ransomware',
    description:
      'Configuración de NAS local más copia cifrada externa y prueba periódica de restauración, acompañada de asistencia remota en el día.',
  },
];

export function CaseStudiesSection() {
  return (
    <section aria-labelledby="casos-heading" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
        <SectionHeader
          className="mb-10"
          accent="green"
          label="Casos reales resumidos · Sin datos de clientes"
          id="casos-heading"
          title="Intervenciones habituales resueltas en la comarca"
        />
        <div className="flex flex-wrap gap-6">
          {CASES.map((item) => (
            <article
              key={item.title}
              className="flex-[1_1_320px] min-w-0 rounded-3xl bg-[#F1F5F9] p-8"
            >
              <div className="flex flex-wrap justify-between gap-x-4 gap-y-1.5 text-[15px] font-bold">
                <span className="text-[#047857]">{item.place}</span>
                <span className="font-medium text-[#475569]">{item.meta}</span>
              </div>
              <h3 className="mt-4 text-[22px] leading-tight tracking-[-0.015em] font-bold">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
