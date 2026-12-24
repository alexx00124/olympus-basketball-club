import { nosotrosPage } from "@/content/nosotros";
import { CtaBand } from "@/features/home/components/CtaBand";
import { AboutIntro } from "./components/AboutIntro";
import { AboutRows } from "./components/AboutRows";

export function NosotrosPage() {
  return (
    <>
      <section className="focus-on-dark bg-navy pt-[73px] pb-[58px] text-white max-[520px]:pt-[47px] max-[520px]:pb-[37px]">
        <div className="site-container">
          <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold uppercase">
            {nosotrosPage.kicker}
          </p>
          <h1 className="mt-3 mb-[14px] max-[520px]:text-[3.55rem]">
            {nosotrosPage.title}
          </h1>
        </div>
      </section>

      <section className="bg-white py-[82px] max-[860px]:py-[52px] max-[520px]:py-[43px]">
        <div className="site-container">
          <AboutIntro />
          <AboutRows />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
