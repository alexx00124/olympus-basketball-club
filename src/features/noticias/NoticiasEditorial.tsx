import Image from 'next/image';
import { borradoresNoticias, noticias, type Noticia } from '@/content/noticias';
import { borradorExperiencia } from '@/content/experiencias';

type TarjetaEditorial = Noticia & {
  tipo: 'noticia' | 'experiencia';
};

function etiqueta(item: TarjetaEditorial): string {
  if (item.estado === 'borrador') {
    return item.tipo === 'experiencia' ? 'Borrador · Experiencias' : 'Borrador · Noticias';
  }
  return item.fecha ?? 'Noticia del club';
}

/**
 * Composición editorial de la referencia: una tarjeta destacada a la izquierda
 * y dos tarjetas horizontales a la derecha. Sin publicaciones oficiales se muestran
 * únicamente los borradores del diseño, rotulados como tales.
 */
export function NoticiasEditorial() {
  const hayOficiales = noticias.length > 0;
  const tarjetas: readonly TarjetaEditorial[] = hayOficiales
    ? noticias.map((item) => ({ ...item, tipo: 'noticia' as const }))
    : [
        ...borradoresNoticias.map((item) => ({ ...item, tipo: 'noticia' as const })),
        { ...borradorExperiencia, tipo: 'experiencia' as const },
      ];

  return (
    <section
      aria-labelledby="noticias-editorial-titulo"
      className="bg-paper py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]"
    >
      <div className="site-container">
        <div className="mb-[30px] max-w-[800px]">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
            Trayectoria · Noticias
          </p>
          <h2 id="noticias-editorial-titulo" className="mt-3 mb-[10px]">
            Dentro y fuera de la cancha
          </h2>
        </div>

        <p className="mb-[26px] border-l-[3px] border-gold bg-white px-4 py-3 text-sm text-body">
          {hayOficiales
            ? 'Publicaciones verificadas del club.'
            : 'Aún no hay noticias oficiales publicadas. Los espacios siguientes son borradores editoriales del diseño de referencia, no publicaciones confirmadas.'}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 max-[520px]:gap-[15px] lg:grid-cols-[1.35fr_1fr]">
          {tarjetas.map((item, index) => {
            const destacada = index === 0;
            return (
              <article
                key={item.id}
                className={`overflow-hidden border border-line bg-white ${
                  destacada
                    ? 'flex flex-col sm:row-span-2'
                    : 'grid grid-cols-[40%_1fr] sm:flex sm:flex-col lg:grid lg:min-h-[190px] lg:grid-cols-[43%_1fr]'
                }`}
              >
                <Image
                  src={item.imagen}
                  alt="Fotografía de referencia del proyecto"
                  width={612}
                  height={344}
                  unoptimized
                  loading="lazy"
                  className={
                    destacada
                      ? 'aspect-[16/10] w-full object-cover'
                      : 'h-full w-full object-cover sm:aspect-[16/9] lg:aspect-auto'
                  }
                />
                <div className={`flex flex-col justify-center ${destacada ? 'p-5 sm:p-6 max-[520px]:p-[14px]' : 'p-4 sm:p-5 max-[520px]:p-[14px]'}`}>
                  <p className="text-[0.65rem] font-bold tracking-[0.08em] text-gold-dark uppercase">
                    {etiqueta(item)}
                  </p>
                  <h3
                    className={`mt-2 ${
                      destacada
                        ? 'text-[2.65rem] max-[520px]:text-[2.25rem]'
                        : 'text-[1.8rem] max-[520px]:text-[1.7rem]'
                    }`}
                  >
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-body max-[520px]:text-[13px]">
                    {item.resumen}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-body">
          Las noticias y experiencias oficiales se publicarán aquí una vez aprobadas por el club.
        </p>
      </div>
    </section>
  );
}
