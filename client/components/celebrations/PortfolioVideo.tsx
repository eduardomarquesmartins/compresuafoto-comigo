"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import styles from "./celebrations.module.css";

export default function PortfolioVideo({ file, poster, label }: { file: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden) {
        void video.play().catch(() => {});
      } else {
        video.pause();
        video.muted = true;
        setMuted(true);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.6;
      syncPlayback();
    }, { threshold: [0, 0.6] });
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  function toggleAudio() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.paused) void video.play().catch(() => {});
  }

  return (
    <>
      <video ref={videoRef} controls muted playsInline preload="none" poster={poster} aria-label={label} onVolumeChange={(event) => setMuted(event.currentTarget.muted)}>
        <source src={`/feerfilmes/${file}.mp4`} type="video/mp4" />
        Seu navegador não suporta este vídeo. <a href={`/feerfilmes/${file}.mp4`}>Abrir o filme</a>.
      </video>
      <button type="button" className={styles.videoSoundButton} onClick={toggleAudio} aria-label={muted ? `Ativar som: ${label}` : `Silenciar: ${label}`}>
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        {muted ? "Ativar som" : "Silenciar"}
      </button>
    </>
  );
}
