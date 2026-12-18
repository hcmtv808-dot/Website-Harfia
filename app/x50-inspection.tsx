"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import data from "./x50-inspection-data.json";

const base = "/assets/products/x50-inspection/";
type Photo = { id: string; alt: string; width: number; height: number; transparent?: boolean };
type Part = {
  id: string; title: string; action: string; description: string; source?: string;
  pin?: { x: number; y: number; label: string };
  photos: Photo[];
};
const parts: readonly Part[] = data.parts;
const engine = parts.find(part => part.id === "engine");
const levels = [1, 1.5, 2, 3];

const clipDuration = 10.04;
const frameCount = 25;
function frameUrl(time: number) {
  const index = Math.min(frameCount - 1, Math.round(time * 2.4));
  return base + "frames/" + String(index).padStart(2, "0") + ".webp";
}

function transparentVideoSources() {
  // Safari and iOS browsers use HEVC with alpha. Other browsers try VP9 with alpha.
  const appleVideo = navigator.vendor === "Apple Computer, Inc." || /iPad|iPhone|iPod/.test(navigator.userAgent);
  return (appleVideo ? ["orbit-alpha.mov", "orbit-alpha.webm"] : ["orbit-alpha.webm", "orbit-alpha.mov"]).map(file => base + file);
}

function hasTransparentCorner(video: HTMLVideoElement) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return false;
  try {
    context.drawImage(video, 0, 0, 8, 8, 0, 0, 2, 2);
    return context.getImageData(0, 0, 2, 2).data[3] < 8;
  } catch {
    return false;
  }
}

export default function X50Inspection({ onGallery }: { onGallery: () => void }) {
  const [view, setView] = useState<"video" | "rear" | "parts">("video");
  const [detail, setDetail] = useState<Part | null>(null);
  const [playing, setPlaying] = useState(false);
  const [frameRun, setFrameRun] = useState(0);
  const [sources, setSources] = useState<string[]>([]);
  const [candidate, setCandidate] = useState(0);
  const [verified, setVerified] = useState(false);
  const [frameFailed, setFrameFailed] = useState(false);
  const frameMode = candidate >= 2;
  const source = sources[candidate];
  const [photoFailed, setPhotoFailed] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(clipDuration);
  const [zoom, setZoom] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const wantedPlay = useRef(false);
  const currentTime = useRef(0);
  const frameBaseline = useRef(0);
  const failedCandidate = useRef(-1);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const returnTo = useRef("");
  const controls = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const id = useId();

  useEffect(() => { setSources(transparentVideoSources()); }, []);

  useEffect(() => {
    if (!frameMode || !playing) return;
    const started = performance.now();
    const startTime = frameBaseline.current;
    let ticket = 0;
    function tick(now: number) {
      const next = Math.min(clipDuration, startTime + (now - started) / 1000);
      currentTime.current = next;
      setTime(next);
      if (next < clipDuration) ticket = requestAnimationFrame(tick);
      else {
        wantedPlay.current = false;
        setPlaying(false);
      }
    }
    ticket = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(ticket);
  }, [frameMode, playing, frameRun]);

  const nextFrame = frameUrl(Math.min(clipDuration, time + 1 / 2.4));
  useEffect(() => {
    if (!frameMode || view !== "video" || frameFailed) return;
    const next = new Image();
    next.src = nextFrame;
  }, [frameMode, view, frameFailed, nextFrame]);

  useEffect(() => {
    if (!moved.current) return;
    const trigger = returnTo.current && controls.current?.querySelector<HTMLButtonElement>('[data-part="' + returnTo.current + '"]');
    if (trigger) trigger.focus();
    else heading.current?.focus();
    returnTo.current = "";
    moved.current = false;
  }, [view, detail]);

  function resetStage() {
    setPhotoFailed(false);
    setZoom(0);
    stage.current?.scrollTo(0, 0);
    moved.current = true;
  }

  function navigate(next: typeof view) {
    if (next === view && !detail) return;
    pause();
    setDetail(null);
    resetStage();
    setView(next);
  }

  function inspect(part: Part) {
    resetStage();
    setDetail(part);
  }

  function pause() {
    wantedPlay.current = false;
    video.current?.pause();
    setPlaying(false);
  }

  function seek(value: number) {
    const next = Math.min(duration, Math.max(0, value));
    currentTime.current = next;
    frameBaseline.current = next;
    if (video.current) video.current.currentTime = next;
    setTime(next);
  }

  function tryNext() {
    if (failedCandidate.current === candidate || frameMode) return;
    failedCandidate.current = candidate;
    video.current?.pause();
    setPlaying(false);
    setVerified(false);
    setCandidate(candidate + 1);
    if (candidate === 1) {
      setDuration(clipDuration);
      frameBaseline.current = Math.min(clipDuration, currentTime.current);
      setPlaying(wantedPlay.current);
    }
  }

  function useFrames() {
    pause();
    setDuration(clipDuration);
    setCandidate(2);
  }

  async function play() {
    wantedPlay.current = true;
    if (currentTime.current >= duration || video.current?.ended) seek(0);
    if (frameMode) {
      frameBaseline.current = currentTime.current;
      setFrameRun(run => run + 1);
      setPlaying(true);
      return;
    }
    const element = video.current;
    if (!element || !source) return;
    try { await element.play(); }
    catch (error) {
      if (video.current !== element || (error instanceof DOMException && error.name === "AbortError")) return;
      tryNext();
    }
  }

  function scrub(value: number) {
    pause();
    seek(value);
  }

  function changeZoom(index: number) {
    const el = stage.current;
    const next = Math.min(levels.length - 1, Math.max(0, index));
    if (!el || next === zoom) return;
    const ratio = levels[next] / levels[zoom];
    const left = (el.scrollLeft + el.clientWidth / 2) * ratio - el.clientWidth / 2;
    const top = (el.scrollTop + el.clientHeight / 2) * ratio - el.clientHeight / 2;
    setZoom(next);
    requestAnimationFrame(() => el.scrollTo({ left, top }));
  }

  const photo = detail?.photos[0];
  const showStage = view !== "parts" || !!detail;
  const bad = view === "video" && frameFailed;

  return (
    <section className="x50-inspection" aria-labelledby={id}>
      <div className="x50-inspection-tools" role="group" aria-label="Tampilan panel X50">
        <button type="button" aria-pressed={view === "video"} onClick={() => navigate("video")}>Video putar</button>
        <button type="button" aria-pressed={view === "rear"} onClick={() => navigate("rear")}>Foto belakang asli</button>
        <button type="button" aria-pressed={view === "parts"} onClick={() => navigate("parts")}>Periksa bagian</button>
        <button type="button" onClick={onGallery}>Galeri foto</button>
      </div>
      <h3 id={id} ref={heading} tabIndex={-1}>{detail?.title ?? (view === "video" ? "X50 360° · Video putar" : view === "rear" ? "Tampak belakang X50" : "Pilih bagian X50")}</h3>
      {detail && <p>{detail.description}{detail.source && <> <small>({detail.source})</small></>}</p>}
      {view === "video" && <p>Visualisasi AI dari empat foto asli. Akhir klip berhenti di sudut yang berbeda dari awal.</p>}
      <div className="x50-inspection-stage" hidden={!showStage || bad} data-zoomed={zoom > 0}
        style={{ "--x50-scale": levels[zoom], "--x50-aspect": photo ? photo.width + " / " + photo.height : "16 / 9" } as CSSProperties} tabIndex={0} aria-label="Tampilan X50" ref={stage}
        onPointerDown={event => {
          if (!zoom || event.button !== 0 || !event.isPrimary) return;
          const el = event.currentTarget;
          el.setPointerCapture(event.pointerId);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: el.scrollLeft, top: el.scrollTop };
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;
          event.currentTarget.scrollLeft = start.left + start.x - event.clientX;
          event.currentTarget.scrollTop = start.top + start.y - event.clientY;
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onKeyDown={event => {
          if (["+", "=", "-", "0"].includes(event.key)) {
            event.preventDefault();
            changeZoom(event.key === "0" ? 0 : zoom + (event.key === "-" ? -1 : 1));
          }
          if (view !== "video" || bad) return;
          if (event.key === " ") {
            event.preventDefault();
            if (playing) pause();
            else void play();
          }
          if (!zoom && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
            event.preventDefault();
            scrub(time + (event.key === "ArrowLeft" ? -0.5 : 0.5));
          }
        }}
      >
        {!frameMode && <video key={source ?? "waiting"} ref={video} src={source} poster={base + "poster-alpha.webp"} preload="metadata" width={1920} height={1080}
          style={{ visibility: verified ? undefined : "hidden" }}
          muted playsInline hidden={view !== "video"} aria-label="Visualisasi putar X50 dari foto asli"
          onLoadedMetadata={event => {
            const el = event.currentTarget;
            if (Number.isFinite(el.duration)) {
              setDuration(el.duration);
              if (currentTime.current > 0) el.currentTime = Math.min(currentTime.current, el.duration);
            }
            if (wantedPlay.current) void play();
          }}
          onLoadedData={event => {
            if (hasTransparentCorner(event.currentTarget)) setVerified(true);
            else tryNext();
          }}
          onTimeUpdate={event => {
            currentTime.current = event.currentTarget.currentTime;
            setTime(currentTime.current);
          }}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { wantedPlay.current = false; setPlaying(false); }}
          onError={tryNext}
        />}
        {view === "video" && !frameMode && !verified && <img className="x50-inspection-poster" src={base + "poster-alpha.webp"} alt="" width={1920} height={1080} />}
        {view === "video" && frameMode && !frameFailed && <img src={frameUrl(time)} alt="Sudut X50 dari bingkai video transparan" width={768} height={432} onError={() => { pause(); setFrameFailed(true); }} />}
        {view === "rear" && !photoFailed && <img src={base + "rear-alpha.webp"} alt="Foto asli Harfia X50 dari belakang" width={2600} height={1463} draggable={false} onError={() => setPhotoFailed(true)} />}
        {photo && !photoFailed && <img key={photo.id} src={base + photo.id + (photo.transparent ? "-alpha.webp" : ".webp")} alt={photo.alt} width={photo.width} height={photo.height} draggable={false} onError={() => setPhotoFailed(true)} />}
        {photoFailed && <p role="status">Foto tidak dapat dimuat. Gunakan galeri foto untuk melihat unit.</p>}
      </div>
      {view === "video" && (bad ? <p role="status">Tampilan putar tidak dapat dimuat. Empat foto asli tersedia di galeri foto.</p> : <>
        {frameMode && <p role="status">Mode cadangan memakai bingkai transparan dari klip yang sama.</p>}
        {candidate === 1 && !verified && <p role="status">Mencoba format video alternatif.</p>}
        <label className="x50-inspection-timeline" htmlFor={id + "-timeline"}>
          <span>{frameMode ? "Posisi putaran" : "Waktu video"}</span><output aria-hidden="true">{time.toFixed(1)} / {duration.toFixed(1)} dtk</output>
          <input id={id + "-timeline"} type="range" min={0} max={duration} step="any" value={Math.min(time, duration)} aria-valuetext={time.toFixed(1) + " detik dari " + duration.toFixed(1)} onChange={event => scrub(event.currentTarget.valueAsNumber)} />
        </label>
        <div className="x50-inspection-tools">
          <button type="button" onClick={() => playing ? pause() : void play()}>{playing ? "Jeda" : "Putar"}</button>
          <button type="button" onClick={() => { seek(0); void play(); }}>Ulang</button>
          {!frameMode && <button type="button" onClick={useFrames}>Gunakan mode bingkai</button>}
        </div>
      </>)}
      {showStage && !bad && !photoFailed && <div className="x50-inspection-tools" role="group" aria-label="Perbesar tampilan">
        <button type="button" disabled={zoom === levels.length - 1} onClick={() => changeZoom(zoom + 1)}>Zoom masuk</button>
        <button type="button" disabled={zoom === 0} onClick={() => changeZoom(zoom - 1)}>Zoom keluar</button>
        <button type="button" disabled={zoom === 0} onClick={() => changeZoom(0)}>Ukuran awal</button>
        <output aria-live="polite">{levels[zoom] * 100}%</output>
      </div>}
      {view === "parts" && (detail ? <div className="x50-inspection-tools">
        {detail.id === "hood" && engine && <button type="button" onClick={() => inspect(engine)}>Lihat mesin</button>}
        <button type="button" onClick={() => { returnTo.current = detail.id; resetStage(); setDetail(null); }}>Kembali ke bagian</button>
      </div> : <div ref={controls}>
        {!mapFailed && <div className="x50-inspection-map">
          <img src={base + "right-side-alpha.webp"} alt={data.side.alt} width={data.side.width} height={data.side.height} onError={() => setMapFailed(true)} />
          {parts.map(part => part.pin && <button key={part.id} type="button" className="x50-inspection-pin" aria-label={part.pin.label} title={part.pin.label} style={{ left: part.pin.x + "%", top: part.pin.y + "%" }} onClick={() => inspect(part)}><span aria-hidden="true">+</span></button>)}
        </div>}
        {mapFailed && <p role="status">Foto samping gagal dimuat. Pilih bagian dari daftar.</p>}
        <ul className="x50-inspection-parts" aria-label="Bagian traktor">
          {parts.map(part => <li key={part.id}><button type="button" data-part={part.id} onClick={() => inspect(part)}>{part.action}</button></li>)}
        </ul>
      </div>)}
    </section>
  );
}
