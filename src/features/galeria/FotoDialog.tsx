'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { FotoGaleria } from '@/content/galeria';

interface FotoDialogProps {
  foto: FotoGaleria | null;
  onClose: () => void;
}

/** Diálogo nativo accesible para ampliar una fotografía de la galería. */
export function FotoDialog({ foto, onClose }: FotoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (foto && !dialog.open) dialog.showModal();
    if (!foto && dialog.open) dialog.close();
  }, [foto]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="foto-dialog-titulo"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      className="w-[min(90vw,920px)] max-w-none border-0 bg-white p-0 text-navy shadow-[0_20px_70px_rgba(0,0,0,0.5)] backdrop:bg-navy/85"
    >
      <div className="relative p-5 sm:p-9">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cerrar fotografía ampliada"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center border border-line bg-white text-navy hover:bg-paper"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
        {foto && (
          <>
            <Image
              src={foto.src}
              alt={foto.titulo}
              width={1200}
              height={800}
              unoptimized
              className="mx-auto max-h-[70vh] w-full object-contain"
            />
            <p
              id="foto-dialog-titulo"
              className="mt-4 text-sm font-bold tracking-[0.06em] text-navy uppercase"
            >
              {foto.titulo}
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}
