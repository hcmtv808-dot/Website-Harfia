"use client";

import { useEffect, useRef, useState } from "react";
import { useHarfiaAudio } from "./harfia-audio";

type YouTubePlayer = {
  destroy: () => void;
  pauseVideo: () => void;
  getPlayerState: () => number;
};
type YouTubeAPI = {
  Player: new (
    node: HTMLElement,
    options: {
      host: string;
      videoId: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number }) => void;
        onError: () => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: { PLAYING: number };
};
declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YouTubeAPI> | null = null;
function loadYouTubeAPI(): Promise<YouTubeAPI> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<YouTubeAPI>((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    const script = document.createElement("script");
    let finished = false;
    const timeout = window.setTimeout(() => finish(new Error("YouTube is unavailable.")), 15000);
    const finish = (error?: Error) => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timeout);
      if (window.onYouTubeIframeAPIReady === ready) window.onYouTubeIframeAPIReady = previousReady;
      script.onerror = null;
      if (error) {
        script.remove();
        apiPromise = null;
        reject(error);
      } else if (window.YT?.Player) {
        resolve(window.YT);
      }
    };
    const ready = () => {
      try { previousReady?.(); } finally {
        finish(window.YT?.Player ? undefined : new Error("YouTube is unavailable."));
      }
    };
    window.onYouTubeIframeAPIReady = ready;
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => finish(new Error("YouTube is unavailable."));
    document.head.appendChild(script);
  });
  return apiPromise;
}

export default function YouTubePlayer({ videoId, title }: { videoId: string; title: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const { stopJingleForVideo, registerVideoPause } = useHarfiaAudio();

  useEffect(() => {
    let disposed = false;
    let player: YouTubePlayer | null = null;
    let unregister: (() => void) | undefined;
    setState("loading");
    stopJingleForVideo();
    loadYouTubeAPI().then((YT) => {
      if (disposed || !containerRef.current) return;
      // YouTube owns this child, while React retains ownership of its wrapper.
      const child = document.createElement("div");
      containerRef.current.replaceChildren(child);
      player = new YT.Player(child, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        playerVars: { autoplay: 1, playsinline: 1, rel: 0, hl: "id", enablejsapi: 1, origin: window.location.origin },
        events: {
          onReady: ({ target }) => {
            if (disposed) return;
            setState("ready");
            const iframe = containerRef.current?.querySelector("iframe");
            if (iframe) iframe.title = title;
            unregister = registerVideoPause(() => {
              target.pauseVideo();
            });
            if (target.getPlayerState() === YT.PlayerState.PLAYING) stopJingleForVideo();
          },
          onStateChange: ({ data }) => {
            if (!disposed && data === YT.PlayerState.PLAYING) stopJingleForVideo();
          },
          onError: () => { if (!disposed) setState("error"); },
        },
      });
    }).catch(() => { if (!disposed) setState("error"); });
    return () => {
      disposed = true;
      unregister?.();
      player?.destroy();
    };
  }, [videoId, title, registerVideoPause, stopJingleForVideo]);

  return (
    <div className="youtube-player" data-harfia-video-intent>
      <div ref={containerRef} className="youtube-player-frame" />
      {state !== "ready" && (
        <div className="youtube-player-status" role="status">
          {state === "loading" ? "Memuat video YouTube…" : <>
            <p>Video belum dapat dimuat.</p>
            <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer" onClick={stopJingleForVideo}>Tonton di YouTube</a>
          </>}
        </div>
      )}
    </div>
  );
}
