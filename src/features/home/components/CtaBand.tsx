import { homeCta } from "@/content/home";
import { ButtonLink } from "./ButtonLink";

export function CtaBand() {
  return (
    <section className="bg-gold py-[45px] max-[520px]:py-8">
      <div className="site-container grid grid-cols-[1.25fr_1fr] items-center gap-9 max-[860px]:grid-cols-1 max-[520px]:gap-5">
        <div>
          <h2 className="text-[clamp(2.5rem,4vw,4rem)]">{homeCta.title}</h2>
          <p className="mt-3 text-navy">{homeCta.description}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3 max-[860px]:justify-start max-[520px]:gap-2">
          <ButtonLink
            href={homeCta.primary.href}
            variant="navy"
            inActions
          >
            {homeCta.primary.label}
          </ButtonLink>
          <ButtonLink
            href={homeCta.secondary.href}
            variant="outline-navy"
            inActions
          >
            {homeCta.secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
