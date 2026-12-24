import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { site } from "@/config/site";
import { contacto } from "@/content/contacto";
import { documentos } from "@/content/documentos";
import { contactLink, navigation, signupLink } from "@/content/navegacion";
import { assetPath } from "@/lib/asset-path";
import { Brand } from "./Brand";

export function Footer() {
  const whatsappNumber = contacto.whatsapp.replace(/\D/g, "");
  const channels = [
    { label: "WhatsApp", href: whatsappNumber ? `https://wa.me/${whatsappNumber}` : "" },
    { label: "Instagram", href: contacto.instagram },
    { label: "Facebook", href: contacto.facebook },
    { label: "Correo", href: contacto.correo ? `mailto:${contacto.correo}` : "" },
  ];

  return (
    <footer className="focus-on-dark border-t border-white/15 bg-navy text-white">
      <div className="site-container py-8 lg:pt-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.15fr_.75fr_1fr_1.2fr] lg:gap-6">
          <div className="space-y-3">
            <Brand />
            <p className="flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} aria-hidden className="text-gold" /> {site.location}
            </p>
            <ul className="flex flex-wrap gap-x-4 text-sm">
              {channels.map(({ label, href }) => href && (
                <li key={label}><a href={href} className="inline-flex min-h-11 items-center gap-1 hover:text-gold">{label}<ArrowUpRight size={12} aria-hidden /></a></li>
              ))}
              {!channels.some(({ href }) => href) && <li className="text-muted">Redes oficiales pendientes de confirmar.</li>}
            </ul>
          </div>
          <nav aria-label="Enlaces del pie de página">
            <h2 className="mb-3 font-sans text-xs tracking-wider text-gold">Navegación</h2>
            <ul className="grid text-sm">
              {[...navigation, contactLink, signupLink].map(({ label, href }) => (
                <li key={href}><Link href={href} className="inline-flex min-h-11 items-center hover:text-gold">{label}</Link></li>
              ))}
            </ul>
          </nav>
          {documentos.map(({ title, entries }) => (
            <section key={title}>
              <h2 className="mb-3 font-sans text-xs tracking-wider text-gold">{title}</h2>
              <ul className="grid gap-2 text-sm">
                {entries.map(({ title, href }) => (
                  <li key={title}>
                    {href
                      ? <a href={href.startsWith("/") ? assetPath(href as `/${string}`) : href} className="inline-flex min-h-11 items-center hover:text-gold">{title}</a>
                      : <span className="text-muted">{title}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-4 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {site.founded} {site.name}</p>
          {documentos.some(({ entries }) => entries.some(({ href }) => !href)) && (
            <p>Documentos oficiales pendientes de publicación.</p>
          )}
        </div>
      </div>
    </footer>
  );
}
