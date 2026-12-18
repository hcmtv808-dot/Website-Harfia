"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ShoppingBag, Building2, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { products, type Product } from "./product-data";
import X50Inspection from "./x50-inspection";

const categories = [
  ["all", "Semua produk"],
  ["wheel-tractor", "Traktor roda empat"],
  ["crawler", "Traktor crawler"],
  ["combine", "Combine harvester"],
  ["implement", "Implement"],
] as const;

const homepageCardImages: Partial<Record<string, string>> = {
  x50: "/assets/products/x50-home-gloss-alpha.webp",
  "x50-pro": "/assets/products/x50-pro-home-alpha.webp",
};

export default function ProductCatalog({ compact = false, onRetail }: { compact?: boolean; onRetail: (topic: string) => void }) {
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const [angle, setAngle] = useState(0);
  const [inspection, setInspection] = useState(false);
  const inspectionToggle = useRef<HTMLButtonElement>(null);
  const rotationButton = useRef<HTMLButtonElement>(null);
  const [purchase, setPurchase] = useState<"retail" | "inaproc">("retail");
  const opener = useRef<HTMLElement | null>(null);
  const openingRetail = useRef(false);
  const swipeStart = useRef<number | null>(null);
  const shown = products.filter(p => category === "all" ? (!compact || p.category !== "implement") : p.category === category);
  useEffect(() => {
    if (compact || new URLSearchParams(window.location.search).get("x50") !== "putar") return;
    const x50 = products.find(product => product.id === "x50");
    if (!x50) return;
    opener.current = rotationButton.current;
    setInspection(true);
    setSelected(x50);
  }, [compact]);
  function show(product: Product, trigger: HTMLButtonElement, mode: "retail" | "inaproc" = "retail", openInspection = false) {
    opener.current = trigger;
    swipeStart.current = null;
    openingRetail.current = false;
    setAngle(0);
    setInspection(openInspection);
    setPurchase(mode);
    setSelected(product);
  }
  function moveAngle(change: number) {
    if (selected) {
      const count = selected.gallery.length;
      setAngle(current => (current + change + count) % count);
    }
  }
  function retail(product: Product) {
    openingRetail.current = true;
    setSelected(null);
    onRetail(`Pembelian retail — ${product.name}`);
  }
  return (
    <div className={`machine-catalog ${compact ? "machine-catalog-compact" : ""}`} id={compact ? undefined : "katalog"}>
      <div className="machine-filters" role="group" aria-label="Kategori produk">
        {categories.map(([value, label]) => <button key={value} onClick={() => setCategory(value)} aria-pressed={category === value}>
          {label}<span>{products.filter(p => value === "all" ? (!compact || p.category !== "implement") : p.category === value).length}</span>
        </button>)}
      </div>
      {compact && <p className="machine-catalog-note">Pilih pembelian retail atau pengadaan melalui INAPROC pada produk yang Anda butuhkan.</p>}
      <div className="machine-grid">
        {shown.map(product => <article className="machine-card" key={product.id}>
          {product.image && <button className={product.id === "x50" ? "machine-photo x50-clear-photo" : "machine-photo"} onClick={event => show(product, event.currentTarget)} aria-label={`Lihat foto dan spesifikasi ${product.name}`}>
            {product.isNew && <span className="machine-new">Produk baru</span>}
            <img src={(compact && homepageCardImages[product.id]) || product.image} alt={`${product.name} — ${product.type}`} loading="lazy" />
            <span className="machine-photo-count">{product.gallery.length > 1 ? `${product.gallery.length} sudut foto` : "Lihat unit"} <ArrowUpRight size={14} /></span>
          </button>}
          <div className="machine-copy">
            <p className="product-type">{product.type}</p>
            <h3><button onClick={event => show(product, event.currentTarget)}>{product.name}</button></h3>
            <div className="machine-facts">{product.meta.map(item => <span key={item}>{item}</span>)}</div>
            <button className="machine-detail-link" onClick={event => show(product, event.currentTarget)}>{product.gallery.length ? "Foto & spesifikasi" : "Lihat spesifikasi"} <ArrowRight size={16} /></button>
            {product.id === "x50" && <button type="button" ref={rotationButton} className="x50-card-inspection" onClick={event => show(product, event.currentTarget, "retail", true)}>Lihat X50 360°</button>}
            <div className="machine-buy-actions" aria-label={`Pilihan pembelian ${product.name}`}>
              <button onClick={() => retail(product)}><ShoppingBag size={15} /> Retail</button>
              <button onClick={event => show(product, event.currentTarget, "inaproc")}><Building2 size={15} /> INAPROC</button>
            </div>
          </div>
        </article>)}
      </div>
      <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent className="machine-dialog" onCloseAutoFocus={event => {
          event.preventDefault();
          if (!openingRetail.current) opener.current?.focus();
        }}>
          <DialogHeader>
            <DialogTitle className="machine-dialog-title">HARFIA {selected?.name}</DialogTitle>
            <DialogDescription className="machine-dialog-type">{selected?.type}{selected?.isNew ? " · Produk baru" : ""}</DialogDescription>
          </DialogHeader>
          {selected && <>
            {selected.id === "x50" && <div className="x50-inspection-tools">
              <button type="button" ref={inspectionToggle} aria-expanded={inspection} onClick={() => setInspection(!inspection)}>{inspection ? "Tutup panel inspeksi" : "Lihat X50 360°"}</button>
            </div>}
            {selected.id === "x50" && inspection && <X50Inspection onGallery={() => {
              setInspection(false);
              inspectionToggle.current?.focus();
            }} />}
            <div className={selected.gallery.length ? "machine-detail-grid" : undefined}>
              {selected.gallery.length > 0 && <div className="machine-gallery" onKeyDown={event => {
                if (selected.gallery.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
                event.preventDefault();
                moveAngle(event.key === "ArrowLeft" ? -1 : 1);
              }}>
                <div className={selected.id === "x50" ? "machine-gallery-main x50-clear-photo" : "machine-gallery-main"}
                  onPointerDown={event => {
                    if (!event.isPrimary || event.button !== 0 || selected.gallery.length < 2) return;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    swipeStart.current = event.clientX;
                  }}
                  onPointerCancel={() => { swipeStart.current = null; }}
                  onPointerUp={event => {
                    if (!event.isPrimary || swipeStart.current === null) return;
                    const distance = event.clientX - swipeStart.current;
                    swipeStart.current = null;
                    if (Math.abs(distance) >= 36) moveAngle(distance > 0 ? -1 : 1);
                  }}>
                  <img src={selected.gallery[angle].src} alt={`${selected.name}, tampak ${selected.gallery[angle].label.toLowerCase()}`} draggable={false} />
                </div>
                {selected.gallery.length > 1 && <div className="machine-gallery-controls">
                  <button type="button" onClick={() => moveAngle(-1)} aria-label="Foto sebelumnya"><ChevronLeft aria-hidden="true" size={20} /></button>
                  <span role="status">{selected.gallery[angle].label} · {angle + 1} dari {selected.gallery.length}</span>
                  <button type="button" onClick={() => moveAngle(1)} aria-label="Foto berikutnya"><ChevronRight aria-hidden="true" size={20} /></button>
                </div>}
                <div className="machine-thumbnails" role="group" aria-label={`Sudut foto ${selected.name}`}>
                  {selected.gallery.map((photo, index) => <button key={photo.src} aria-pressed={angle === index} onClick={() => setAngle(index)}>
                    <img src={photo.src} alt="" /><span>{photo.label}</span>
                  </button>)}
                </div>
                <p className="machine-photo-note">Foto unit Harfia. Implement yang terlihat pada foto mengikuti paket penawaran.</p>
              </div>}
              <div className="machine-detail-copy">
                <div className="machine-facts">{selected.meta.map(item => <span key={item}>{item}</span>)}</div>
                <p>{selected.description}</p>
                {!selected.gallery.length && <p>Foto unit belum tersedia di katalog.</p>}
                {selected.certificationNote && <div className="machine-certification-note">
                  <strong>Persiapan sertifikasi X50</strong><p>{selected.certificationNote}</p>
                </div>}
                <div className="machine-purchase">
                  <h3>Pilih cara pembelian</h3>
                  <div className="machine-purchase-tabs" role="group" aria-label="Cara pembelian">
                    <button aria-pressed={purchase === "retail"} onClick={() => setPurchase("retail")}><ShoppingBag size={16} /> Retail</button>
                    <button aria-pressed={purchase === "inaproc"} onClick={() => setPurchase("inaproc")}><Building2 size={16} /> Pengadaan</button>
                  </div>
                  {purchase === "retail" ? <div className="machine-purchase-panel">
                    <strong>Penawaran langsung dari Harfia</strong>
                    <p>Diskusikan harga, paket implement, pengiriman, dan ketersediaan unit dengan tim kami.</p>
                    <button className="btn" onClick={() => retail(selected)}>Minta Penawaran Retail <ArrowRight size={16} /></button>
                  </div> : <div className="machine-purchase-panel">
                    <strong>Pengadaan melalui INAPROC</strong>
                    <p>{selected.inaprocNote || "Buka halaman produk Harfia di INAPROC untuk memeriksa spesifikasi, harga, stok, dan ketentuan pengadaan terbaru."}</p>
                    <a className="btn" href={selected.inaprocUrl} target="_blank" rel="noopener noreferrer">
                      {selected.inaprocKind === "product" ? "Buka Produk di INAPROC" : "Buka Toko Harfia di INAPROC"} <ArrowUpRight size={16} />
                    </a>
                    <small>Transaksi dan ketentuan akhir mengikuti katalog INAPROC.</small>
                  </div>}
                </div>
              </div>
            </div>
            <div className="machine-specs">
              <h3>Spesifikasi produk</h3>
              <div className="machine-spec-note"><Info size={18} /><p><strong>Spesifikasi sementara.</strong> Baris bertanda “Asumsi awal” adalah perkiraan, belum menjadi spesifikasi resmi. Konfirmasikan konfigurasi akhir pada penawaran Harfia.</p></div>
              <table><tbody>{selected.specs.map(spec => <tr key={spec.label}><th scope="row">{spec.label}</th><td>{spec.value}{spec.assumed && <span className="machine-assumption">Asumsi awal</span>}</td></tr>)}</tbody></table>
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
