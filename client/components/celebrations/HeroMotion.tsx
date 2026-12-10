"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./celebrations.module.css";

export default function HeroMotion({ prefix }: { prefix: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    const update = () => {
      if (
        preference.matches ||
        !inView ||
        document.hidden ||
        userPaused.current
      )
        video.current?.pause();
      else video.current?.play().catch(() => {});
    };
    const observer = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      update();
    });
    if (video.current) observer.observe(video.current);
    update();
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <>
      <video
        ref={video}
        className={styles.heroFilm}
        muted
        loop
        playsInline
        preload="none"
        poster={`/feerfilmes/${prefix}-film.jpg`}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`/feerfilmes/${prefix}-loop.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        className={styles.motionControl}
        onClick={() => {
          if (video.current?.paused) {
            userPaused.current = false;
            video.current.play().catch(() => {});
          } else {
            userPaused.current = true;
            video.current?.pause();
          }
        }}
        aria-label={
          playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"
        }
      >
        <span
          className={`${styles.motionDot} ${playing ? styles.motionDotActive : ""}`}
          aria-hidden="true"
        />
        {playing ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
        <span>{playing ? "EM REPRODUÇÃO · PAUSAR" : "PAUSADO · REPRODUZIR"}</span>
      </button>
    </>
  );
}
