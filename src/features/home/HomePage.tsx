import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";
import {
  getHomeGallery,
  getHomeNews,
  homeClubLinks,
  homeGalleryPending,
  homeHero,
  homeNewsLinks,
} from "@/content/home";
import { AboutIntro } from "@/features/nosotros/components/AboutIntro";
import { AboutRows } from "@/features/nosotros/components/AboutRows";
import { ContactSection } from "@/features/contacto/ContactSection";
import { ButtonLink } from "./components/ButtonLink";
import { CtaBand } from "./components/CtaBand";

const sectionPadding =
  "py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]";

export function HomePage() {
  const news = getHomeNews();
  const gallery = getHomeGallery();

  return (
    <>
      <section className="focus-on-dark relative min-h-[680px] overflow-hidden bg-navy text-white max-[860px]:min-h-[600px]">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 left-[38%] max-[860px]:left-0 max-[520px]:bottom-auto max-[520px]:h-[72%]"
        >
          <Image
            src={assetPath("/images/mision-original.webp")}
            alt=""
            fill
            sizes="100vw"
            unoptimized
            className="object-cover object-[56%_50%] max-[860px]:object-center max-[520px]:object-[52%_0%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 left-[38%] hidden min-[861px]:block"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#0a1931 0%,#0a1931ad 20%,#0a193124 80%),linear-gradient(0deg,#0a1931b0,transparent 40%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden min-[521px]:max-[860px]:block"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#0a1931e6,#0a193172),linear-gradient(0deg,#0a1931 0%,transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 min-[521px]:hidden"
          style={{
            backgroundImage:
              "linear-gradient(0deg,#0a1931 19%,#0a1931bc 55%,#0a193138 100%)",
          }}
        />

        <div className="site-container relative flex min-h-[680px] flex-col justify-center pt-[60px] pb-[100px] max-[860px]:min-h-[600px] max-[520px]:justify-end max-[520px]:pt-[140px] max-[520px]:pb-[104px]">
          <div className="max-w-[570px] max-[860px]:max-w-[540px]">
            <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase max-[520px]:text-[10px] max-[520px]:tracking-[0.12em]">
              {homeHero.eyebrow}
            </p>
            <h1 className="mt-[14px] mb-0">
              <Image
                src={assetPath("/images/wordmark-header.webp")}
                alt="OLYMPUS"
                width={760}
                height={177}
                unoptimized
                loading="eager"
                sizes="(max-width: 520px) 100vw, 545px"
                className="-ml-7 h-auto w-full max-w-[545px] max-[860px]:-ml-[18px] max-[520px]:-ml-3 max-[520px]:max-w-full"
              />
            </h1>
            <h2 className="mt-2 mb-[18px] text-[clamp(2.25rem,4.1vw,3.5rem)] leading-none font-bold tracking-normal text-white normal-case max-[520px]:mt-2 max-[520px]:mb-3 max-[520px]:text-[2.4rem]">
              {homeHero.tagline}
            </h2>
            <p className="mb-[27px] max-w-[470px] text-[17px] text-[#e0e6ef] max-[520px]:mb-5 max-[520px]:text-[15px]">
              {homeHero.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 max-[520px]:gap-2">
              <ButtonLink href={homeHero.primaryCta.href} inActions>
                {homeHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={homeHero.secondaryCta.href}
                variant="outline"
                inActions
              >
                {homeHero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
          <div className="absolute right-0 bottom-7 left-0 flex justify-between text-[11px] font-bold tracking-[0.1em] text-[#ced9e9] uppercase max-[860px]:gap-3 max-[860px]:text-[9px]">
            <Link
              href={homeHero.explore.href}
              className="inline-flex max-w-[100px] items-center gap-1 text-gold hover:text-white"
            >
              <ArrowDown size={14} aria-hidden className="shrink-0" />
              {homeHero.explore.label}
            </Link>
            <span className="text-right max-[520px]:max-w-[140px]">
              {homeHero.note}
            </span>
          </div>
        </div>
      </section>

      <section id="nosotros" className={`scroll-mt-24 bg-paper ${sectionPadding}`}>
        <div className="site-container">
          <AboutIntro />
          <AboutRows />
          <ButtonLink href="/nosotros/" variant="outline-navy">
            Conoce nuestra historia
          </ButtonLink>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding}`}>
        <div className="site-container">
          <div className="mb-[30px] max-w-[800px]">
            <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
              Equipo y trayectoria
            </p>
            <h2 className="mt-3 mb-2.5">Nuestro club</h2>
          </div>
          <div className="grid grid-cols-3 gap-3.5 max-[860px]:grid-cols-2 max-[520px]:grid-cols-1">
            {homeClubLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between gap-4 border-l-[3px] border-gold bg-paper p-[25px] font-bold transition-colors hover:bg-navy hover:text-white max-[520px]:p-[18px]"
              >
                <span>{label}</span>
                <ArrowUpRight size={16} aria-hidden className="shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-paper ${sectionPadding}`}>
        <div className="site-container">
          <div className="mb-[30px] max-w-[800px]">
            <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
              Noticias y experiencias
            </p>
            <h2 className="mt-3 mb-2.5">Dentro y fuera de la cancha</h2>
          </div>
          <div className="mb-[26px] grid grid-cols-[1.35fr_1fr] gap-5 max-[860px]:grid-cols-2 max-[520px]:grid-cols-1 max-[520px]:gap-[15px]">
            {news.map((item, index) => {
              const featured = index === 0;

              return (
                <article
                  key={item.id}
                  className={`overflow-hidden border border-line bg-white ${
                    featured
                      ? "row-span-2 flex flex-col max-[520px]:row-span-1"
                      : "grid min-h-[190px] grid-cols-[43%_1fr] max-[860px]:flex max-[860px]:flex-col max-[520px]:grid max-[520px]:min-h-0 max-[520px]:grid-cols-[40%_1fr]"
                  }`}
                >
                  <Image
                    src={item.imagen}
                    alt="Fotografía de referencia del proyecto"
                    width={960}
                    height={540}
                    unoptimized
                    className={
                      featured
                        ? "aspect-[16/10] h-auto w-full object-cover"
                        : "h-full w-full object-cover min-[521px]:max-[860px]:aspect-video min-[521px]:max-[860px]:h-auto max-[520px]:h-full max-[520px]:aspect-auto"
                    }
                  />
                  <div className="p-5 max-[520px]:p-3.5">
                    <p className="text-[10px] leading-[1.4] font-bold tracking-[0.08em] text-gold-dark uppercase">
                      {item.estado === "borrador" ? "Borrador" : "Publicación"}{" "}
                      · {item.fecha ?? "Fecha pendiente"}
                    </p>
                    <h3
                      className={`mt-[9px] mb-[9px] ${
                        featured
                          ? "text-[2.65rem] max-[520px]:text-[2.25rem]"
                          : "text-[1.8rem] max-[520px]:text-[1.7rem]"
                      }`}
                    >
                      {item.titulo}
                    </h3>
                    <p className="text-sm text-body max-[520px]:text-[13px]">
                      {item.resumen}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <ButtonLink href={homeNewsLinks.all} variant="outline-navy">
            Ver noticias
          </ButtonLink>
        </div>
      </section>

      <section
        className={`focus-on-dark bg-navy text-white ${sectionPadding}`}
      >
        <div className="site-container">
          <div className="mb-[30px] max-w-[800px]">
            <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
              Galería
            </p>
            <h2 className="mt-3 mb-2.5">A pie de cancha.</h2>
          </div>
          <div className="mb-[26px] grid auto-rows-[200px] grid-cols-[1.4fr_1fr_1fr] gap-3 max-[860px]:auto-rows-[175px] max-[860px]:grid-cols-2 max-[520px]:auto-rows-[135px] max-[520px]:gap-2">
            {gallery.map((foto, index) => (
              <Link
                key={foto.id}
                href={homeNewsLinks.gallery}
                aria-label={`Ver en la galería: ${foto.titulo}`}
                className={`group relative block min-w-0 overflow-hidden bg-[#122542] text-white ${
                  index === 0 ? "row-span-2 max-[520px]:col-span-2" : ""
                }`}
              >
                <Image
                  src={foto.src}
                  alt={foto.titulo}
                  fill
                  sizes="(max-width: 520px) 50vw, 33vw"
                  unoptimized
                  className="object-cover transition-transform duration-[250ms] group-hover:scale-[1.035]"
                />
                <span className="absolute right-0 bottom-0 left-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-[15px] pt-[30px] pb-3 text-[13px] font-bold max-[520px]:px-2.5 max-[520px]:pt-[22px] max-[520px]:pb-[9px] max-[520px]:text-[11px]">
                  {foto.titulo}
                  <ArrowUpRight size={14} aria-hidden className="shrink-0" />
                </span>
              </Link>
            ))}
            <div className="flex flex-col items-center justify-center gap-2.5 bg-[#122542] p-3 text-center">
              <Play size={44} aria-hidden className="text-gold" />
              <p className="text-[13px] font-bold text-white">
                {homeGalleryPending.title}
                <br />
                <small className="text-[0.85em] font-normal text-muted">
                  {homeGalleryPending.detail}
                </small>
              </p>
            </div>
          </div>
          <ButtonLink href={homeNewsLinks.gallery} variant="outline">
            Ver galería
          </ButtonLink>
        </div>
      </section>

      <CtaBand />
      <ContactSection showTitle />
    </>
  );
}
