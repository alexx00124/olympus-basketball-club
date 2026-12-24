import Image from 'next/image';
import { Compass } from 'lucide-react';
import { experiencias } from '@/content/experiencias';

/** Sección diferenciada para experiencias verificadas, independiente de las noticias. */
export function ExperienciasSection() {
  return (
    <section
      aria-labelledby="experiencias-titulo"
      className="bg-white py-[70px] max-[520px]:py-[43px]"
    >
      <div className="site-container">
        <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
          Trayectoria · Experiencias
        </p>
        <h2 id="experiencias-titulo" className="mt-3 mb-[10px]">
          Experiencias del club
        </h2>

        {experiencias.length === 0 ? (
          <div className="mt-8 flex max-w-[720px] flex-col items-start gap-4 border border-line border-l-[3px] border-l-gold bg-paper p-6 sm:flex-row sm:items-center sm:p-8">
            <Compass
              aria-hidden="true"
              className="h-9 w-9 shrink-0 text-gold"
              strokeWidth={1.5}
            />
            <div>
              <p className="font-bold text-navy">
                Aún no se han publicado experiencias verificadas
              </p>
              <p className="mt-1 text-sm text-body">
                Las actividades y vivencias aprobadas se documentarán aquí por separado de las noticias. El espacio «Una cancha para todo el barrio» permanece como borrador editorial en la sección anterior.
              </p>
            </div>
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiencias.map((item) => (
              <li key={item.id} className="overflow-hidden border border-line bg-paper">
                <Image
                  src={item.imagen}
                  alt={item.titulo}
                  width={612}
                  height={344}
                  unoptimized
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-[0.65rem] font-bold tracking-[0.08em] text-gold-dark uppercase">
                    {item.fecha ?? 'Experiencia del club'}
                  </p>
                  <h3 className="mt-2 text-[1.8rem]">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-body">
                    {item.resumen}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
