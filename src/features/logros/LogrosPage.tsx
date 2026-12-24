import { Diamond } from "lucide-react";
import Image from "next/image";
import { getLogrosPage, type Logro, type LogroTipo } from "@/content/logros";
import { assetPath } from "@/lib/asset-path";

function FotoLogro({ logro }: { logro: Logro }) {
  if (logro.imagen) {
    return (
      <div className="relative aspect-[4/3] bg-navy">
        <Image
          src={assetPath(logro.imagen)}
          alt={`Fotografía de ${logro.titulo}`}
          fill
          sizes="(max-width: 520px) 100vw, 50vw"
          unoptimized
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Fotografía del reconocimiento pendiente"
      className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 bg-[linear-gradient(140deg,#152A45,#0A1931)] p-3 text-center text-[13px] text-muted"
    >
      <Diamond size={38} aria-hidden className="text-gold" />
      <span aria-hidden="true">Fotografía del reconocimiento pendiente</span>
    </div>
  );
}

export function LogrosPage({ tipo }: { tipo: LogroTipo }) {
  const logros = getLogrosPage(tipo);
  const hayOficiales = logros.items.length > 0;

  return (
    <>
      <section className="focus-on-dark bg-navy pt-[73px] pb-[58px] text-white max-[520px]:pt-[47px] max-[520px]:pb-[37px]">
        <div className="site-container">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
            {logros.kicker}
          </p>
          <h1 className="mt-3 mb-[14px] max-[520px]:text-[3.55rem]">
            {logros.title}
          </h1>
          <p className="max-w-[670px] text-muted max-[520px]:text-sm">
            {logros.description}
          </p>
        </div>
      </section>

      <section className="bg-paper py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]">
        <div className="site-container">
          {!hayOficiales && (
            <p className="mb-6 border-l-[3px] border-gold bg-white px-4 py-3 text-body">
              {logros.emptyNotice}
            </p>
          )}
          <div className="grid grid-cols-2 gap-[26px] max-[520px]:grid-cols-1 max-[520px]:gap-3.5">
            {hayOficiales
              ? logros.items.map((logro) => (
                  <article
                    key={logro.id}
                    className="overflow-hidden border border-line bg-white"
                  >
                    <FotoLogro logro={logro} />
                    <div className="p-[26px] max-[1150px]:p-5 max-[520px]:p-[18px]">
                      <h2 className="mb-3 text-[2rem] max-[520px]:text-[1.8rem]">
                        {logro.titulo}
                      </h2>
                      <dl className="mt-[22px]">
                        <div>
                          <dt className="mt-[14px] text-[13px] font-bold text-navy">
                            {logros.subjectLabel}
                          </dt>
                          <dd className="mt-[3px] text-sm text-body">
                            {logro.sujeto}
                          </dd>
                        </div>
                        <div>
                          <dt className="mt-[14px] text-[13px] font-bold text-navy">
                            Campeonato o reconocimiento
                          </dt>
                          <dd className="mt-[3px] text-sm text-body">
                            {logro.evento}
                          </dd>
                        </div>
                        <div>
                          <dt className="mt-[14px] text-[13px] font-bold text-navy">
                            Fecha
                          </dt>
                          <dd className="mt-[3px] text-sm text-body">
                            {logro.fecha}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                ))
              : Array.from({ length: logros.pendingCount }, (_, index) => (
                  <article
                    key={index}
                    className="overflow-hidden border border-line bg-white"
                  >
                    <div
                      role="img"
                      aria-label={logros.photoLabel}
                      className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 bg-[linear-gradient(140deg,#152A45,#0A1931)] p-3 text-center text-[13px] text-muted"
                    >
                      <Diamond size={38} aria-hidden className="text-gold" />
                      <span aria-hidden="true">{logros.photoLabel}</span>
                    </div>
                    <div className="p-[26px] max-[1150px]:p-5 max-[520px]:p-[18px]">
                      <h2 className="mb-3 text-[2rem] max-[520px]:text-[1.8rem]">
                        {logros.pendingTitle}
                      </h2>
                      <dl className="mt-[22px]">
                        {logros.pendingFields.map((field) => (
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
