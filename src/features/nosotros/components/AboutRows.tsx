import Image from "next/image";
import { nosotrosSecciones } from "@/content/nosotros";
import { assetPath } from "@/lib/asset-path";

export function AboutRows() {
  return (
    <>
      {nosotrosSecciones.map(({ id, image, imageAlt, reverse, heading, body }) => (
        <div
          key={id}
          className="grid grid-cols-2 items-center gap-[72px] border-t border-line py-12 max-[1150px]:gap-10 max-[860px]:gap-[25px] max-[520px]:grid-cols-1 max-[520px]:gap-[22px] max-[520px]:py-[31px]"
        >
          <Image
            src={assetPath(image)}
            alt={imageAlt}
            width={960}
            height={540}
            unoptimized
            className={`aspect-video h-auto w-full object-cover ${reverse ? "min-[521px]:order-2" : ""}`}
          />
          <div>
            <h2 className="mb-[18px] max-[520px]:mb-3 max-[520px]:text-[2.8rem]">{heading}</h2>
            <p className="text-base leading-[1.75] text-body max-[860px]:text-sm">{body}</p>
          </div>
        </div>
      ))}
    </>
  );
}
