import Image from "next/image";
import { nosotrosIntro } from "@/content/nosotros";
import { assetPath } from "@/lib/asset-path";

export function AboutIntro() {
  return (
    <div className="mb-[34px] grid grid-cols-2 items-center gap-[72px] max-[1150px]:gap-10 max-[860px]:gap-[25px] max-[520px]:grid-cols-1 max-[520px]:gap-[22px]">
      <div>
        <p className="text-[0.77rem] leading-[1.4] font-bold tracking-[0.145em] text-gold-dark uppercase">
          {nosotrosIntro.eyebrow}
        </p>
        <h2 className="mt-3 mb-6 max-[520px]:mb-[17px] max-[520px]:text-[3rem]">
          {nosotrosIntro.headingLines[0]}
          <br />
          {nosotrosIntro.headingLines[1]}
        </h2>
        {nosotrosIntro.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={`text-base leading-[1.75] text-body max-[860px]:text-sm ${
              index > 0 ? "mt-4" : ""
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>
      <Image
        src={assetPath(nosotrosIntro.image)}
        alt={nosotrosIntro.imageAlt}
        width={960}
        height={540}
        unoptimized
        className="aspect-[612/344] h-auto w-full object-cover max-[520px]:aspect-video"
      />
    </div>
  );
}
