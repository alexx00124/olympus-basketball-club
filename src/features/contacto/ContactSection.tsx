import { FormularioInscripcion } from "@/features/inscripciones/FormularioInscripcion";
import { CanalesPanel } from "./CanalesPanel";

export function ContactSection({ showTitle = false }: { showTitle?: boolean }) {
  return (
    <section
      aria-labelledby={showTitle ? "contacto-titulo" : "formulario-inscripcion-titulo"}
      className="bg-paper py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]"
    >
      <div className="site-container">
        {showTitle && <h2 id="contacto-titulo" className="mb-7">Contáctanos</h2>}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.65fr_1fr] lg:gap-7">
          <FormularioInscripcion titleLevel={showTitle ? "h3" : "h2"} />
          <CanalesPanel />
        </div>
      </div>
    </section>
  );
}
