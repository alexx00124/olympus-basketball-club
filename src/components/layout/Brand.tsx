import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { assetPath } from "@/lib/asset-path";

export function Brand() {
  return (
    <Link href="/" aria-label={`${site.name} — Inicio`} className="inline-flex w-48 shrink-0 items-center gap-2 sm:w-56">
      <Image src={assetPath("/images/emblema-header.webp")} width={400} height={219} alt="" unoptimized className="h-auto w-[35%]" />
      <span className="grid w-[65%] gap-1 text-center">
        <Image src={assetPath("/images/wordmark-header.webp")} width={760} height={177} alt="" unoptimized className="h-auto w-full" />
        <span className="text-[9px] leading-none font-bold tracking-[.08em] whitespace-nowrap text-gold uppercase sm:text-[10px]">{site.descriptor}</span>
      </span>
    </Link>
  );
}
