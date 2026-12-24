import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-navy p-6 text-white">
      <div className="focus-on-dark grid max-w-xl justify-items-start gap-5">
        <p className="text-xs font-bold tracking-widest text-gold">OLYMPUS · 404</p>
        <h1 className="text-5xl sm:text-7xl">Página no encontrada</h1>
        <p className="text-muted">La página que buscas no está disponible.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-gold px-5 py-3 font-bold text-navy hover:bg-[#edc74b]">
          <ArrowLeft size={18} aria-hidden /> Volver a Inicio
        </Link>
      </div>
    </main>
  );
}
