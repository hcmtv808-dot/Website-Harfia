"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import YouTubePlayer from "./youtube-player";
import { useHarfiaAudio } from "./harfia-audio";

export const youtubeChannel = "https://www.youtube.com/@harfiacontructionmachinery";
const videos = [
  { id: "zUdw1_mggOA", thumbnail: "https://i.ytimg.com/vi/zUdw1_mggOA/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLCoDw5VA1QaK_oUpKnEX7kRz_9KWw", fallback: "combine.png", category: "Combine harvester", title: "HRC-110 Max: Panen Cepat, Hasil Maksimal", duration: "2:24" },
  { id: "bj25h-T0_z0", thumbnail: "https://i.ytimg.com/vi/bj25h-T0_z0/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLC2vOjPkAJhfyR-SRR_W28sfOtVaw", fallback: "crawler.png", category: "Crawler tractor", title: "XCT-110 Max: Tangguh di Medan Berat", duration: "1:53" },
  { id: "VlPGo3iphG0", thumbnail: "https://i.ytimg.com/vi/VlPGo3iphG0/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLC2JIDyFQKZpcKqwP9YBAQL_8z7rw", fallback: "tractor.png", category: "Traktor 50 HP", title: "HTR-855: Kekuatan dan Presisi di Setiap Lahan", duration: "2:39" },
  { id: "wANNXTOZ4TI", thumbnail: "https://i.ytimg.com/vi/wANNXTOZ4TI/hq720.jpg?sqp=-oaymwEXCNAFEJQDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLAJLaWXDBG8UypUvQ5ZRv0xpSGCRA", fallback: "hero.jpg", category: "Panduan operasional", title: "Mengoperasikan HTR-855 dengan Disc Plough & Rotary Tiller", duration: "9:57" },
];

function VideoThumbnail({ video }: { video: (typeof videos)[number] }) {
  const [failed, setFailed] = useState(false);
  return <img src={failed ? `/assets/${video.fallback}` : video.thumbnail} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function VideoGallery() {
  const { stopJingleForVideo } = useHarfiaAudio();
  const [activeId, setActiveId] = useState(videos[0].id);
  const [playingId, setPlayingId] = useState<string | null>(null);
  return (
    <section id="video" className="section video-section" aria-labelledby="video-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Harfia dalam aksi</p>
            <h2 id="video-title">Kenali mesinnya.<br />Lihat cara kerjanya.</h2>
          </div>
          <a className="video-channel-link" href={youtubeChannel} target="_blank" rel="noopener noreferrer" onClick={stopJingleForVideo}>
            <Play size={24} aria-hidden="true" /> YouTube Harfia <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="video-field-story">
          <img src="/assets/field/generasi-petani.jpeg" alt="Anak muda di depan traktor Harfia dalam dokumentasi kehidupan keluarga petani" width={2048} height={1167} loading="lazy" />
          <div>
            <p className="eyebrow">Dekat dengan keluarga petani</p>
            <h3>Teknologi yang tumbuh bersama manusia.</h3>
            <p>Di balik setiap mesin, ada pekerjaan, keluarga, dan masa depan yang diperjuangkan. Harfia mendukung mekanisasi yang dekat dengan kebutuhan petani.</p>
            <p>Kenali mesin dan cara penggunaannya melalui video Harfia berikut.</p>
          </div>
        </div>
        <Tabs className="video-gallery" orientation="vertical" value={activeId} onValueChange={(id) => { setActiveId(id); setPlayingId(null); }}>
          <div className="video-main">
            {videos.map((video) => (
              <TabsContent key={video.id} value={video.id} className="video-panel">
                <div className="video-screen">
                  {playingId === video.id ? (
                    <YouTubePlayer key={video.id} videoId={video.id} title={video.title} />
                  ) : (
                    <button className="video-poster" data-harfia-video-intent onClick={() => { stopJingleForVideo(); setPlayingId(video.id); }} aria-label={`Putar video: ${video.title}`}>
                      <VideoThumbnail video={video} />
                      <span className="video-play"><Play size={28} fill="currentColor" aria-hidden="true" /></span>
                      <span className="video-play-label">Putar video</span>
                    </button>
                  )}
                </div>
                <div className="video-caption">
                  <div><span>{video.category}</span><h3>{video.title}</h3></div>
                  <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" onClick={stopJingleForVideo}>Buka di YouTube <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </TabsContent>
            ))}
          </div>
          <TabsList className="video-list" aria-label="Pilih video Harfia">
            {videos.map((video) => (
              <TabsTrigger className="video-choice" value={video.id} key={video.id}>
                <span className="video-thumbnail"><VideoThumbnail video={video} /><span>{video.duration}</span></span>
                <span className="video-choice-copy"><small>{video.category}</small><strong>{video.title}</strong></span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </section>
  );
}
