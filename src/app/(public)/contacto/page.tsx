import type { Metadata } from 'next';
import { ContactSection } from '@/features/contacto/ContactSection';

export const metadata: Metadata = {
  title: 'Contacto e inscripciones',
};

export default function ContactoPage() {
  return (
    <>
      <section className="focus-on-dark bg-navy pt-[73px] pb-[58px] text-white max-[520px]:pt-[47px] max-[520px]:pb-[37px]">
        <div className="site-container">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
            Contacto e inscripciones
          </p>
          <h1 className="mt-3 mb-[14px] max-[520px]:text-[3.55rem]">
            Contáctanos
          </h1>
          <p className="max-w-[670px] text-base text-muted max-[520px]:text-sm">
            Inscríbete o solicita información sobre el club.
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
