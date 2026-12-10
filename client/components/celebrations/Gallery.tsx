"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, Plus, X } from "lucide-react";
import type { Photo } from "./content";
import photoSizes from "./photo-sizes.json";
import styles from "./celebrations.module.css";

const dimensions: Record<string, { width: number; height: number }> = photoSizes;

export default function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? photos : photos.slice(0, 12);

  const move = (step: number) =>
    setActive((current) => (current + step + photos.length) % photos.length);

  const current = photos[active] ?? photos[0];

  return (
    <>
      <div className={styles.gallery}>
        {visible.map((photo, index) => (
          <figure key={photo.file} className={styles.galleryItem}>
            <button
              type="button"
              onClick={() => {
                setActive(index);
                dialog.current?.showModal();
              }}
              aria-label={`Ampliar: ${photo.caption}`}
            >
              <Image
                src={`/feerfilmes/${photo.file}.webp`}
                alt={photo.caption}
                width={dimensions[photo.file].width}
                height={dimensions[photo.file].height}
                sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 32vw"
              />
              <span className={styles.galleryHoverOverlay} aria-hidden="true">
                <span />
                <span className={styles.galleryHoverIcon}>
                  <Expand size={16} />
                </span>
              </span>
            </button>
          </figure>
        ))}
      </div>

      {!expanded && photos.length > visible.length && (
        <button
          type="button"
          className={styles.morePhotos}
          onClick={() => setExpanded(true)}
        >
          <span>Abrir a seleção completa</span>
          <span className={styles.morePhotosMeta}>
            {photos.length} fotografias
          </span>
          <Plus size={18} />
        </button>
      )}

      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label="Galeria de fotografias"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            move(-1);
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            move(1);
          }
        }}
      >
        <div className={styles.lightboxBar}>
          <span>
            {active + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Fechar galeria"
          >
            <X size={18} />
          </button>
        </div>
        <div className={styles.lightboxPhoto}>
          <Image
            src={`/feerfilmes/${current.file}.webp`}
            alt={current.caption}
            fill
            sizes="90vw"
          />
        </div>
        <div className={styles.lightboxControls}>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Fotografia anterior"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Próxima fotografia"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
