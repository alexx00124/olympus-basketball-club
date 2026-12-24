import type { Metadata } from 'next';
import { GaleriaGrid } from '@/features/galeria/GaleriaGrid';

export const metadata: Metadata = {
  title: 'Galería',
};

export default function GaleriaPage() {
  return (
    <>
      <section className="focus-on-dark bg-navy pt-[73px] pb-[58px] text-white max-[520px]:pt-[47px] max-[520px]:pb-[37px]">
        <div className="site-container">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
            Trayectoria
          </p>
          <h1 className="mt-3 mb-[14px] max-[520px]:text-[3.55rem]">
            A pie de cancha.
          </h1>
          <p className="max-w-[670px] text-base text-muted max-[520px]:text-sm">
            Galería del club.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="galeria-titulo"
        className="focus-on-dark bg-navy py-[82px] text-white max-[860px]:py-[52px] max-[520px]:py-[43px]"
      >
        <div className="site-container">
          <div className="mb-8 max-w-[800px]">
            <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
              Trayectoria · Galería
            </p>
            <h2 id="galeria-titulo" className="mt-3">
              Momentos del club
            </h2>
          </div>

          <GaleriaGrid />

          <p className="mt-6 text-xs text-muted">
            Fotografías de referencia del proyecto. La selección definitiva y la autorización de uso de imagen están pendientes de confirmación.
          </p>
        </div>
      </section>
    </>
  );
}
