"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contactLink, navigation, signupLink, trayectoria } from "@/content/navegacion";

const navLinkClass = "flex min-h-11 items-center px-3 py-2 font-bold transition-colors hover:text-gold aria-[current=page]:text-gold lg:px-0";
const signupClass = "inline-flex min-h-11 items-center justify-center bg-gold px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-[#edc74b]";

function normalize(path: string) {
  return path.replace(/\/$/, "") || "/";
}

export function Navbar() {
  const pathname = normalize(usePathname());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const navRoot = useRef<HTMLDivElement>(null);
  const trackRoot = useRef<HTMLDivElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const trackButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!trackRoot.current?.contains(event.target)) setTrackOpen(false);
      if (!navRoot.current?.contains(event.target)) setMobileOpen(false);
    }

    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, []);

  function closeMenus() {
    setTrackOpen(false);
    setMobileOpen(false);
  }

  function current(href: string) {
    return pathname === normalize(href) ? "page" : undefined;
  }

  return (
    <div
      ref={navRoot}
      className="lg:flex lg:items-center lg:gap-6 xl:gap-10"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (trackOpen) {
          setTrackOpen(false);
          trackButton.current?.focus();
        } else if (mobileOpen) {
          closeMenus();
          mobileButton.current?.focus();
        }
      }}
    >
      <button
        ref={mobileButton}
        type="button"
        className="flex min-h-11 items-center gap-2 px-1 text-sm font-bold lg:hidden"
        aria-expanded={mobileOpen}
        aria-controls="site-navigation"
        onClick={() => (mobileOpen ? closeMenus() : setMobileOpen(true))}
      >
        {mobileOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />} Menú
      </button>

      <nav
        id="site-navigation"
        aria-label="Navegación principal"
        className={`${mobileOpen ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-74px)] flex-col overflow-auto border-b border-white/15 bg-navy px-6 py-4 text-sm lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 xl:gap-8`}
      >
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)} onClick={closeMenus} className={navLinkClass}>{label}</Link>
        ))}
        <div ref={trackRoot} className="relative">
          <button
            ref={trackButton}
            type="button"
            className={`${navLinkClass} w-full justify-between gap-1 lg:w-auto ${pathname.startsWith("/trayectoria/") ? "text-gold" : ""}`}
            aria-expanded={trackOpen}
            aria-controls="trayectoria-links"
            onClick={() => setTrackOpen(!trackOpen)}
          >
            Trayectoria
            {pathname.startsWith("/trayectoria/") && !trackOpen && <span className="sr-only"> (sección actual)</span>}
            <ChevronDown size={14} aria-hidden className={`transition-transform ${trackOpen ? "rotate-180" : ""}`} />
          </button>
          <div
            id="trayectoria-links"
            hidden={!trackOpen}
            className="relative isolate my-2 overflow-hidden border border-navy/15 bg-paper px-4 py-2 text-navy shadow-xl lg:absolute lg:top-full lg:left-0 lg:my-1 lg:w-[21rem] lg:px-5"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_#d9c8c6,_transparent_65%)] opacity-60" />
            {trayectoria.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={current(href)}
                onClick={closeMenus}
                className="block px-2 py-3.5 text-base font-bold transition-colors hover:bg-navy/8 focus-visible:outline-offset-0 focus-visible:outline-gold-dark aria-[current=page]:text-gold-dark sm:text-lg"
              >{label}</Link>
            ))}
          </div>
        </div>
        <Link href={contactLink.href} aria-current={current(contactLink.href)} onClick={closeMenus} className={navLinkClass}>{contactLink.label}</Link>
        <Link href={signupLink.href} onClick={closeMenus} className={`${signupClass} mt-2 lg:hidden`}>{signupLink.label}</Link>
      </nav>
      <Link href={signupLink.href} onClick={closeMenus} className={`${signupClass} hidden lg:inline-flex`}>{signupLink.label}</Link>
    </div>
  );
}
