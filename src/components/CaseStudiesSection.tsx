import { SectionHeader } from './SectionHeader';

const CASES = [
  {
    place: 'La Navata · Galapagar',
    meta: 'Particular · 24 h',
    title: 'Portátil lento: de disco mecánico a SSD',
    description:
      'Clonamos el disco entero: fotos, correo y certificado digital siguieron en su sitio. El arranque pasó de más de 2 minutos a 14 segundos.',
  },
  {
    place: 'Los Peñascales · Torrelodones',
    meta: 'Teletrabajo · 1 jornada',
    title: 'Chalet de 3 plantas sin Wi-Fi estable en el despacho',
    description:
      'Pasamos cable Ethernet entre plantas y pusimos puntos de acceso con cable. Videollamadas estables, sin repetidores de enchufe.',
  },
  {
    place: 'Polígono P-29 · Villalba',
    meta: 'Pyme 8 puestos',
    title: 'Plan de mantenimiento y copias de seguridad contra ransomware',
    description:
      'Montamos un NAS en la oficina y una copia cifrada fuera, con pruebas periódicas de restauración y asistencia remota en el día.',
  },
];

export function CaseStudiesSection() {
  return (
    <section aria-labelledby="casos-heading" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
        <SectionHeader
          className="mb-10"
          accent="green"
          label="Casos reales · sin datos de clientes"
          id="casos-heading"
          title="Trabajos habituales en casas y oficinas de la zona"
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
