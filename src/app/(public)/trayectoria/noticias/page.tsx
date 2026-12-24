import type { Metadata } from 'next';
import { NoticiasEditorial } from '@/features/noticias/NoticiasEditorial';
import { ExperienciasSection } from '@/features/experiencias/ExperienciasSection';

export const metadata: Metadata = {
  title: 'Noticias y experiencias',
};

export default function NoticiasPage() {
  return (
    <>
      <section className="focus-on-dark bg-navy pt-[73px] pb-[58px] text-white max-[520px]:pt-[47px] max-[520px]:pb-[37px]">
        <div className="site-container">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
            Trayectoria
          </p>
          <h1 className="mt-3 mb-[14px] max-[520px]:text-[3.55rem]">
            Noticias y experiencias
          </h1>
          <p className="max-w-[670px] text-base text-muted max-[520px]:text-sm">
            Historias, novedades y momentos dentro y fuera de la cancha.
          </p>
        </div>
      </section>

      <NoticiasEditorial />
      <ExperienciasSection />
    </>
  );
}
