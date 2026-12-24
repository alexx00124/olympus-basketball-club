'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Maximize2, Play } from 'lucide-react';
import {
  fotosGaleria,
  videosGaleria,
  type FotoGaleria,
  type VideoGaleria,
} from '@/content/galeria';
import { FotoDialog } from './FotoDialog';
import { VideoDialog } from './VideoDialog';

/** Cuadrícula asimétrica de la galería con ampliación accesible y video bajo demanda. */
export function GaleriaGrid() {
  const [fotoActiva, setFotoActiva] = useState<FotoGaleria | null>(null);
  const [videoActivo, setVideoActivo] = useState<VideoGaleria | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 auto-rows-[135px] gap-2 sm:auto-rows-[175px] sm:gap-3 max-[520px]:gap-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:auto-rows-[200px]">
        {fotosGaleria.map((foto, index) => {
          const destacada = Boolean(foto.destacada) && index === 0;
          return (
            <button
              key={foto.id}
              type="button"
              onClick={() => setFotoActiva(foto)}
              aria-label={`Ampliar fotografía: ${foto.titulo}`}
              className={`focus-on-dark group relative block min-w-0 overflow-hidden bg-[#122542] text-left text-white ${
                destacada ? 'col-span-2 row-span-2 lg:col-span-1' : ''
              }`}
            >
              <Image
                src={foto.src}
                alt={foto.titulo}
                width={612}
                height={344}
                unoptimized
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.035] motion-reduce:transition-none"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-2.5 pb-2.5 pt-8 text-[11px] font-bold sm:px-4 sm:pb-3 sm:text-[13px]">
                {foto.titulo}
                <Maximize2 aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
              </span>
            </button>
          );
        })}

        {videosGaleria.length === 0 ? (
          <div
            role="note"
            aria-label="Videos del club pendientes de publicación"
            className="flex flex-col items-center justify-center bg-[#122542] px-4 text-center text-white"
          >
            <Play aria-hidden="true" className="h-10 w-10 text-gold" strokeWidth={1.5} />
            <p className="mt-2 text-[13px] font-bold">
              Videos del club
              <span className="mt-0.5 block text-xs font-normal text-muted">
                Pendientes de publicación
              </span>
            </p>
          </div>
        ) : (
          videosGaleria.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setVideoActivo(video)}
              aria-label={`Reproducir video: ${video.titulo}`}
              className="focus-on-dark flex flex-col items-center justify-center bg-[#122542] px-4 text-center text-white hover:bg-navy-2"
            >
              <Play aria-hidden="true" className="h-10 w-10 text-gold" strokeWidth={1.5} />
              <p className="mt-2 text-[13px] font-bold">
                {video.titulo}
                <span className="mt-0.5 block text-xs font-normal text-muted">
                  Reproducir video
                </span>
              </p>
            </button>
          ))
        )}
      </div>

      <FotoDialog foto={fotoActiva} onClose={() => setFotoActiva(null)} />
      <VideoDialog video={videoActivo} onClose={() => setVideoActivo(null)} />
    </>
  );
}
