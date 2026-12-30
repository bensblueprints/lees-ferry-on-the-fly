"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

// Keep the film URL out of the initial HTML. Hiding an autoplay video
// with CSS alone would still allow phones to start a media request.
export default function DesktopRiver() {
  const [desktopView, setDesktopView] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const show = desktop.matches && document.readyState === "complete";
      setDesktopView(show);
      setEnabled(show && !reduce.matches);
      if (!show || reduce.matches) setReady(false);
    };
    reduce.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    window.addEventListener("load", sync);
    sync();
    return () => {
      reduce.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
      window.removeEventListener("load", sync);
    };
  }, []);

  if (!desktopView) return null;

  return (
    <>
      {enabled && <video
        ref={video}
        aria-hidden="true"
        muted autoPlay loop playsInline
        src="/images/river-adventure.mp4"
        onPlaying={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onError={() => setDesktopView(false)}
        onLoadedData={e => {
          setReady(true);
          const film = e.currentTarget;
          film.play().catch(() => setPaused(true));
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />}
      {(!enabled || ready) && <button
        type="button"
        className="absolute z-20 bottom-5 right-6 grid place-items-center rounded-full w-11 h-11 bg-canyon-deep/70 text-cool-white hover:bg-canyon-deep"
        aria-label={!enabled || paused ? "Play river video" : "Pause river video"}
        onClick={() => {
          if (!enabled) { setEnabled(true); return; }
          const film = video.current;
          if (!film) return;
          if (film.paused) film.play().catch(() => setPaused(true));
          else film.pause();
        }}
      >
        {!enabled || paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>}
    </>
  );
}
