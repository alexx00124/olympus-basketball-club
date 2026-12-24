'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Facebook, Instagram, Mail, MessageCircle, X } from 'lucide-react';
import { contacto, type ContactoOficial } from '@/content/contacto';

type CanalKey = keyof ContactoOficial;

const CANALES: readonly { key: CanalKey; label: string; icon: ReactNode }[] = [
  { key: 'instagram', label: 'Instagram', icon: <Instagram aria-hidden="true" className="h-5 w-5" /> },
  { key: 'facebook', label: 'Facebook', icon: <Facebook aria-hidden="true" className="h-5 w-5" /> },
  { key: 'whatsapp', label: 'WhatsApp', icon: <MessageCircle aria-hidden="true" className="h-5 w-5" /> },
  { key: 'correo', label: 'Correo electrónico', icon: <Mail aria-hidden="true" className="h-5 w-5" /> },
];

function destinoValido(key: CanalKey, valor: string): string | null {
  if (key === 'whatsapp') {
    const digitos = valor.replace(/\D/g, '');
    return /^\d{8,15}$/.test(digitos) ? `https://wa.me/${digitos}` : null;
  }
  if (key === 'correo') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim()) ? `mailto:${valor.trim()}` : null;
  }
  if ((key === 'instagram' || key === 'facebook') && /^https:\/\//i.test(valor.trim())) {
    return valor.trim();
  }
  return null;
}

/** Botones rectangulares de canales oficiales; sin destino muestran estado pendiente. */
export function CanalesOficiales() {
  const [pendiente, setPendiente] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pendiente && !dialog.open) dialog.showModal();
    if (!pendiente && dialog.open) dialog.close();
  }, [pendiente]);

  const hayPendientes = CANALES.some(({ key }) => !destinoValido(key, contacto[key]));

  function activar(key: CanalKey, label: string) {
    const destino = destinoValido(key, contacto[key]);
    if (!destino) {
      setPendiente(label);
      return;
    }
    if (key === 'correo') {
      window.location.assign(destino);
    } else {
      window.open(destino, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <>
      <div className="mt-7 grid gap-2.5">
        {CANALES.map(({ key, label, icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => activar(key, label)}
            className="focus-on-dark flex w-full items-center gap-3.5 border border-[#485772] bg-[#142741] px-4 py-4 text-left text-[15px] font-bold text-white hover:border-gold"
          >
            <span className="grid h-6 w-6 place-items-center text-gold">
              {icon}
            </span>
            {label}
            <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-gold" />
          </button>
        ))}
      </div>

      {hayPendientes && (
        <p className="mt-4 text-xs text-muted">
          Canales oficiales pendientes de confirmar.
        </p>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="canal-pendiente-titulo"
        onClose={() => setPendiente(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="w-[min(90vw,520px)] max-w-none border-0 bg-white p-0 text-navy shadow-[0_20px_70px_rgba(0,0,0,0.5)] backdrop:bg-navy/85"
      >
        <div className="relative p-7 sm:p-9">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar aviso"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center border border-line bg-white text-navy hover:bg-paper"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
          <h3 id="canal-pendiente-titulo" className="pr-10 text-[2rem]">
            {pendiente ?? 'Canal oficial'}
          </h3>
          <p className="mt-4 text-sm text-body">
            Canal oficial pendiente de confirmar por el club.
          </p>
        </div>
      </dialog>
    </>
  );
}
