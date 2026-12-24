import { CircleDot } from "lucide-react";
import Image from "next/image";
import { getDeportistasPage, type Deportista } from "@/content/deportistas";
import { assetPath } from "@/lib/asset-path";

function FotoDeportista({ deportista }: { deportista: Deportista }) {
  if (deportista.foto) {
    return (
      <div className="relative aspect-[3/4] bg-navy">
        <Image
          src={assetPath(deportista.foto)}
          alt={`Fotografía de ${deportista.nombre}`}
          fill
          sizes="(max-width: 520px) 50vw, (max-width: 860px) 50vw, 25vw"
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
      className="flex aspect-[3/4] flex-col items-center justify-center gap-2.5 bg-[linear-gradient(140deg,#152A45,#0A1931)] p-3 text-center text-[13px] text-muted"
    >
      <CircleDot size={38} aria-hidden className="text-gold" />
      <span aria-hidden="true">Fotografía pendiente</span>
    </div>
  );
}

export function DeportistasPage() {
  const { page, oficiales, pendiente } = getDeportistasPage();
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
        </div>
      </section>

      <section className="bg-paper py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]">
        <div className="site-container">
          <div className="grid grid-cols-4 gap-[26px] max-[860px]:grid-cols-2 max-[520px]:gap-3.5">
            {hayOficiales
              ? oficiales.map((deportista) => (
                  <article
                    key={deportista.id}
                    className="overflow-hidden border border-line bg-white"
                  >
                    <FotoDeportista deportista={deportista} />
                    <div className="p-[26px] max-[1150px]:p-5 max-[520px]:p-[18px]">
                      <h2 className="mb-3 text-[2rem] max-[520px]:text-[1.5rem]">
                        {deportista.nombre}
                      </h2>
                      <p className="text-sm text-body max-[520px]:text-xs">
                        Altura: {deportista.altura ?? "por confirmar"}
                      </p>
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
                      className="flex aspect-[3/4] flex-col items-center justify-center gap-2.5 bg-[linear-gradient(140deg,#152A45,#0A1931)] p-3 text-center text-[13px] text-muted"
                    >
                      <CircleDot size={38} aria-hidden className="text-gold" />
                      <span aria-hidden="true">{pendiente.photoLabel}</span>
                    </div>
                    <div className="p-[26px] max-[1150px]:p-5 max-[520px]:p-[18px]">
                      <h2 className="mb-3 text-[2rem] max-[520px]:text-[1.5rem]">
                        {pendiente.name}
                      </h2>
                      <p className="text-sm text-body max-[520px]:text-xs">
                        {pendiente.heightLabel}
                      </p>
                    </div>
                  </article>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}
