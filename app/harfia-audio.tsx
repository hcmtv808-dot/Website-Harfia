"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Music2, Pause, Play } from "lucide-react";
import { usePathname } from "next/navigation";

type AudioCoordination = {
  stopJingleForVideo: () => void;
  registerVideoPause: (pause: () => void) => () => void;
  toggleJingle: () => Promise<void>;
  playing: boolean;
  loading: boolean;
  status: string;
};

const AudioContext = createContext<AudioCoordination | null>(null);

export function useHarfiaAudio() {
  const context = useContext(AudioContext);
  if (!context) throw new Error("Harfia audio provider is missing.");
  return context;
}

// A compact control in the navigation, never floating over page content.
export function HarfiaJingleButton() {
  const { toggleJingle, playing, loading, status } = useHarfiaAudio();
  const label = playing || loading ? "Jeda jingle Harfia" : "Putar jingle Harfia";
  return (
    <div className="jingle-player">
      <button type="button" className={playing ? "is-playing" : ""} onClick={toggleJingle}
        aria-label={label} aria-pressed={playing} title={`${label} · ${status}`}>
        <Music2 size={19} aria-hidden="true" />
        {playing || loading ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
      </button>
      <small className="sr-only" role="status">{status}</small>
    </div>
  );
}

export default function HarfiaAudioProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoPauseRef = useRef<(() => void) | null>(null);
  const playRequestRef = useRef(0);
  const homeAutoplayPendingRef = useRef(false);
  const autoplayAttemptRef = useRef(false);
  const intentionallyStoppedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("HARFIA · 2:52");

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = 0.4;
  }, []);

  const stopJingleForVideo = useCallback(() => {
    homeAutoplayPendingRef.current = false;
    autoplayAttemptRef.current = false;
    intentionallyStoppedRef.current = true;
    playRequestRef.current += 1;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
    setLoading(false);
    setStatus("Berhenti untuk video");
  }, []);

  const registerVideoPause = useCallback((pause: () => void) => {
    videoPauseRef.current = pause;
    return () => {
      if (videoPauseRef.current === pause) videoPauseRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/" || intentionallyStoppedRef.current) return;
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    let disposed = false;
    homeAutoplayPendingRef.current = true;

    async function tryHomeAutoplay() {
      if (disposed || !homeAutoplayPendingRef.current || autoplayAttemptRef.current || !audio) return;
      autoplayAttemptRef.current = true;
      const request = ++playRequestRef.current;
      setLoading(true);
      setStatus("Memuat jingle…");
      try {
        await audio.play();
        if (disposed || request !== playRequestRef.current) return;
        homeAutoplayPendingRef.current = false;
        setPlaying(true);
        setStatus("HARFIA · 2:52");
      } catch (error) {
        if (disposed || request !== playRequestRef.current) return;
        setPlaying(false);
        if (error instanceof DOMException && error.name === "NotAllowedError") {
          // Browsers may require a trusted interaction before audible playback.
          setStatus("Ketuk untuk mengaktifkan suara");
        } else if (error instanceof DOMException && error.name === "AbortError") {
          // Loading or navigation can interrupt play; retain the gesture retry.
          setStatus("Ketuk untuk memutar jingle");
        } else {
          homeAutoplayPendingRef.current = false;
          setStatus("Belum dapat diputar. Coba lagi.");
        }
      } finally {
        if (!disposed && request === playRequestRef.current) {
          autoplayAttemptRef.current = false;
          setLoading(false);
        }
      }
    }

    function onFirstInteraction(event: Event) {
      if (!event.isTrusted || !homeAutoplayPendingRef.current) return;
      if (event instanceof KeyboardEvent && event.key !== "Enter" && event.key !== " ") return;
      const target = event.target instanceof Element ? event.target : null;
      // Let play/pause and video controls own their whole gesture, including
      // touch release and the keyboard-generated click that follows keydown.
      if (target?.closest(".jingle-player, [data-harfia-video-intent]")) return;
      if (event instanceof KeyboardEvent && target?.closest("button, a, input, textarea, select, [role=button], [role=tab], [contenteditable]")) return;
      const link = target?.closest("a[href]");
      if (link instanceof HTMLAnchorElement) {
        const host = new URL(link.href).hostname;
        if (host === "youtu.be" || host === "youtube.com" || host.endsWith(".youtube.com")) return;
      }
      // Document bubbling runs after React's video / pause click handlers,
      // which cancel the pending autoplay before this retry can run.
      void tryHomeAutoplay();
    }

    document.addEventListener("click", onFirstInteraction);
    document.addEventListener("keydown", onFirstInteraction);
    document.addEventListener("touchend", onFirstInteraction, { passive: true });
    document.addEventListener("pointerup", onFirstInteraction, { passive: true });
    audio.addEventListener("canplay", tryHomeAutoplay);
    void tryHomeAutoplay();
    return () => {
      disposed = true;
      homeAutoplayPendingRef.current = false;
      autoplayAttemptRef.current = false;
      playRequestRef.current += 1;
      document.removeEventListener("click", onFirstInteraction);
      document.removeEventListener("keydown", onFirstInteraction);
      document.removeEventListener("touchend", onFirstInteraction);
      document.removeEventListener("pointerup", onFirstInteraction);
      audio.removeEventListener("canplay", tryHomeAutoplay);
    };
  }, [pathname]);

  useEffect(() => {
    function onYouTubeLink(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const host = new URL(link.href).hostname;
      if (host === "youtu.be" || host === "youtube.com" || host.endsWith(".youtube.com")) stopJingleForVideo();
    }
    document.addEventListener("click", onYouTubeLink, true);
    return () => document.removeEventListener("click", onYouTubeLink, true);
  }, [stopJingleForVideo]);

  async function toggleJingle() {
    homeAutoplayPendingRef.current = false;
    autoplayAttemptRef.current = false;
    const audio = audioRef.current;
    if (!audio) return;
    const request = ++playRequestRef.current;
    if (!audio.paused) {
      intentionallyStoppedRef.current = true;
      audio.pause();
      setPlaying(false);
      setLoading(false);
      setStatus("Dijeda · HARFIA");
      return;
    }
    intentionallyStoppedRef.current = false;
    videoPauseRef.current?.();
    if (audio.error) audio.load();
    setLoading(true);
    setStatus("Memuat jingle…");
    try {
      await audio.play();
      if (request !== playRequestRef.current) return;
      setPlaying(true);
      setStatus("HARFIA · 2:52");
    } catch (error) {
      if (request !== playRequestRef.current) return;
      setPlaying(false);
      setStatus(error instanceof DOMException && error.name === "NotAllowedError"
        ? "Ketuk untuk mengaktifkan suara"
        : error instanceof DOMException && error.name === "AbortError"
          ? "Ketuk untuk memutar jingle"
          : "Belum dapat diputar. Coba lagi.");
    } finally {
      if (request === playRequestRef.current) setLoading(false);
    }
  }

  return (
    <AudioContext.Provider value={{ stopJingleForVideo, registerVideoPause, toggleJingle, playing, loading, status }}>
      {children}
      <audio
        ref={audioRef}
        src="/assets/harfia-jingle.mp3"
        preload={pathname === "/" ? "auto" : "none"}
        loop
        onPlaying={() => {
          if (audioRef.current?.paused) return;
          homeAutoplayPendingRef.current = false;
          setPlaying(true);
          setLoading(false);
          setStatus("HARFIA · 2:52");
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setLoading(false);
          setStatus("Belum dapat diputar. Coba lagi.");
        }}
      />
    </AudioContext.Provider>
  );
}
