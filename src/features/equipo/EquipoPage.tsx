import { CircleDot } from "lucide-react";
import Image from "next/image";
import { getEquipoPage, type MiembroEquipo } from "@/content/equipo";
import { assetPath } from "@/lib/asset-path";

function FotoEquipo({ miembro }: { miembro: MiembroEquipo }) {
  if (miembro.foto) {
    return (
      <div className="relative aspect-[4/3] bg-navy">
        <Image
          src={assetPath(miembro.foto)}
          alt={`Fotografía de ${miembro.nombre}`}
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 860px) 50vw, 33vw"
          unoptimized
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Fotografía pendiente"
      className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 bg-[linear-gradient(140deg,#152A45,#0A1931)] p-3 text-center text-[13px] text-muted"
    >
      <CircleDot size={38} aria-hidden className="text-gold" />
      <span aria-hidden="true">Fotografía pendiente</span>
    </div>
  );
}

export function EquipoPage() {
  const { page, oficiales, pendiente } = getEquipoPage();
  const hayOficiales = oficiales.length > 0;

  return (
    <>
      <section className="focus-on-dark bg-navy pt-[73px] pb-[58px] text-white max-[520px]:pt-[47px] max-[520px]:pb-[37px]">
        <div className="site-container">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
            {page.kicker}
          </p>
          <h1 className="mt-3 mb-[14px] max-[520px]:text-[3.55rem]">
            {page.title}
          </h1>
          <p className="max-w-[670px] text-muted max-[520px]:text-sm">
            {page.description}
          </p>
        </div>
      </section>

      <section className="bg-paper py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]">
        <div className="site-container">
          <div className="grid grid-cols-3 gap-[26px] max-[860px]:grid-cols-2 max-[520px]:grid-cols-1 max-[520px]:gap-3.5">
            {hayOficiales
              ? oficiales.map((miembro) => (
                  <article
                    key={miembro.id}
                    className="overflow-hidden border border-line bg-white"
                  >
                    <FotoEquipo miembro={miembro} />
                    <div className="p-[26px] max-[1150px]:p-5 max-[520px]:p-[18px]">
                      <h2 className="mb-3 text-[2rem] max-[520px]:text-[1.8rem]">
                        {miembro.nombre}
                      </h2>
                      <p className="text-xs leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
                        {miembro.cargo}
                      </p>
                      <dl className="mt-[22px]">
                        <div>
                          <dt className="mt-[14px] text-[13px] font-bold text-navy">
                            Formación
                          </dt>
                          <dd className="mt-[3px] text-sm text-body">
                            {miembro.formacion}
                          </dd>
                        </div>
                        <div>
                          <dt className="mt-[14px] text-[13px] font-bold text-navy">
                            Experiencia deportiva o profesional
                          </dt>
                          <dd className="mt-[3px] text-sm text-body">
                            {miembro.experiencia}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                ))
              : Array.from({ length: pendiente.count }, (_, index) => (
                  <article
                    key={index}
                    className="overflow-hidden border border-line bg-white"
                  >
                    <div
                      role="img"
                      aria-label={pendiente.photoLabel}
                      className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 bg-[linear-gradient(140deg,#152A45,#0A1931)] p-3 text-center text-[13px] text-muted"
                    >
                      <CircleDot size={38} aria-hidden className="text-gold" />
                      <span aria-hidden="true">{pendiente.photoLabel}</span>
                    </div>
                    <div className="p-[26px] max-[1150px]:p-5 max-[520px]:p-[18px]">
                      <h2 className="mb-3 text-[2rem] max-[520px]:text-[1.8rem]">
                        {pendiente.name}
                      </h2>
                      <p className="text-xs leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
                        {pendiente.role}
                      </p>
                      <dl className="mt-[22px]">
                        {pendiente.fields.map((field) => (
                          <div key={field.label}>
                            <dt className="mt-[14px] text-[13px] font-bold text-navy">
                              {field.label}
                            </dt>
                            <dd className="mt-[3px] text-sm text-body">
                              {field.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}
