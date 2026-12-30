"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

// Keep the film URL out of the initial HTML. Hiding an autoplay video
// with CSS alone would still allow phones to start a media request.
export default function DesktopRiver() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const sync = () => {
      setEnabled(document.readyState === "complete" && desktop.matches);
      if (!desktop.matches) setReady(false);
    };
    desktop.addEventListener("change", sync);
    window.addEventListener("load", sync);
    sync();
    return () => {
      desktop.removeEventListener("change", sync);
      window.removeEventListener("load", sync);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <video
        ref={video}
        aria-hidden="true"
        muted autoPlay loop playsInline
        src="/images/river-adventure.mp4"
        onPlaying={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onError={() => setEnabled(false)}
        onLoadedData={e => {
          setReady(true);
          const film = e.currentTarget;
          film.play().catch(() => setPaused(true));
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />
      {ready && <button
        type="button"
        className="absolute z-20 bottom-5 right-6 grid place-items-center rounded-full w-11 h-11 bg-canyon-deep/70 text-cool-white hover:bg-canyon-deep"
        aria-label={paused ? "Play river video" : "Pause river video"}
        onClick={() => {
          const film = video.current;
          if (!film) return;
          if (film.paused) film.play().catch(() => setPaused(true));
          else film.pause();
        }}
      >
        {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>}
    </>
  );
}
