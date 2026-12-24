'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { VideoGaleria } from '@/content/galeria';

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

interface VideoDialogProps {
  video: VideoGaleria | null;
  onClose: () => void;
}

/**
 * Reproducción bajo demanda: el reproductor solo se monta tras la acción
 * explícita del usuario, sin carga previa de servicios de terceros ni autoplay.
 */
export function VideoDialog({ video, onClose }: VideoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const valido = Boolean(video && YOUTUBE_ID.test(video.youtubeId));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (valido && !dialog.open) dialog.showModal();
    if (!valido && dialog.open) dialog.close();
  }, [valido]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="video-dialog-titulo"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      className="w-[min(90vw,960px)] max-w-none border-0 bg-white p-0 text-navy shadow-[0_20px_70px_rgba(0,0,0,0.5)] backdrop:bg-navy/85"
    >
      <div className="relative p-5 sm:p-9">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cerrar video"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center border border-line bg-white text-navy hover:bg-paper"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
        {valido && video && (
          <>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
              title={`Video del club: ${video.titulo}`}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="aspect-video w-full border-0 bg-navy"
            />
            <p
              id="video-dialog-titulo"
              className="mt-4 text-sm font-bold tracking-[0.06em] text-navy uppercase"
            >
              {video.titulo}
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}
