"use client";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { HarfiaJingleButton } from "./harfia-audio";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Menu,
  Phone,
  Tractor,
  Wrench,
  Package,
  ShieldCheck,
  Wheat,
  Sprout,
  Leaf,
  MessageCircle,
  ChevronRight,
  Search,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  MapPin,
  Mail,
  X,
  Camera,
  Play,
  Pause,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Toaster, toast } from "sonner";
import VideoGallery, { youtubeChannel } from "./video-gallery";

import ProductCatalog from "./product-catalog";
import BrandPurpose from "./brand-purpose";
import { StakeholderSummary, SustainabilityPage, HumanCapitalPage } from "./stakeholder-programs";
import HarfiaCare, { HarfiaCareSummary } from "./harfia-care";
import { products } from "./product-data";
import { branches, branchProvinceCount } from "./branch-data";

export type View = "home" | "products" | "parts" | "service" | "sustainability" | "human-capital";
const parts = [
  {
    id: "jx0810s",
    name: "Filter Oli JX0810S",
    code: "JX0810S",
    image: "filter.jpg",
    category: "Combine Harvester",
    description:
      "Filter oli untuk combine harvester. Cocokkan kode dan model mesin sebelum memesan.",
    shopeeUrl: "https://shopee.co.id/harfiamachinery",
  },
  {
    id: "sc54ld",
    name: "Vanbelt SC-54 LD",
    code: "SC-54 LD",
    image: "shopee/vanbelt-sc54.jpg",
    category: "Combine Harvester",
    description:
      "V-belt untuk combine harvester. Tim Harfia membantu verifikasi ukuran dan kecocokan.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Vanbelt-SC-54-LD-Combine-Harvester-Spare-Part-i.1366880042.25036607685",
  },
  {
    id: "blade",
    name: "Blade Guide Double Finger",
    code: "Kuku Pisau",
    image: "blade.jpg",
    category: "Combine Harvester",
    description:
      "Komponen pemotong combine harvester. Konfirmasikan model dan nomor part unit Anda.",
    shopeeUrl: "https://shopee.co.id/harfiamachinery",
  },
  {
    id: "socket-combine",
    name: "Socket Combine Harvester",
    code: "Socket",
    image: "shopee/socket.jpg",
    category: "Combine Harvester",
    description:
      "Komponen socket untuk combine harvester Harfia. Periksa bentuk dan model unit sebelum membeli.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Socket-Combine-Harvester-Spare-Part-i.1366880042.28486192328",
  },
  {
    id: "hst-t45c",
    name: "HST T45C",
    code: "T45C",
    image: "shopee/hst-t45c.jpg",
    category: "Combine Harvester",
    description:
      "Unit HST untuk sistem penggerak combine harvester. Pastikan tipe mesin sesuai sebelum pemesanan.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-HST-T45C-Combine-Harvester-Spare-Part-i.1366880042.40952042318",
  },
  {
    id: "auger-weld",
    name: "Auger Weld Impurity Lifting",
    code: "220.03.08.04 PB 68",
    image: "shopee/auger-weld.jpg",
    category: "Combine Harvester",
    description:
      "Auger weld impurity lifting untuk combine harvester PB 68. Cocokkan kode part pada unit Anda.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Auger-Weld-Imourity-Lifting-220.03.08.04-PB-68-Combine-Harvester-Spare-Part-i.1366880042.26735379335",
  },
  {
    id: "bolt-grease",
    name: "Bolt Grease",
    code: "Grease Fitting",
    image: "shopee/bolt-grease.jpg",
    category: "Combine Harvester",
    description:
      "Bolt grease untuk titik pelumasan combine harvester. Verifikasi ukuran drat sebelum membeli.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Bolt-Grease-Combine-Harvester-Spare-Part-i.1366880042.28278423681",
  },
  {
    id: "chain-conveyor",
    name: "Chain of Conveyor",
    code: "Conveyor Chain",
    image: "shopee/chain-conveyor.jpg",
    category: "Combine Harvester",
    description:
      "Rantai conveyor untuk combine harvester. Tim Harfia dapat membantu memastikan kecocokan model.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Chain-Of-Conveyor-Combine-Harvester-Spare-Part-i.1366880042.24192494563",
  },
  {
    id: "steering-gear",
    name: "Steering Gear with Shaft",
    code: "Steering Assembly",
    image: "shopee/steering-gear.jpg",
    category: "Combine Harvester",
    description:
      "Steering gear lengkap dengan shaft untuk combine harvester. Konfirmasi tipe unit sebelum pemesanan.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Steering-Gear-With-Shaft-Combine-Harvester-Spare-Part-i.1366880042.28885387731",
  },
  {
    id: "rotary-blade-rtr180",
    name: "Pisau Rotary RTR-180",
    code: "RTR-180",
    image: "shopee/rotary-blade-rtr180.jpg",
    category: "Traktor Roda 4",
    description:
      "Pisau rotary untuk implement RTR-180 pada traktor roda empat. Pilih variasi sesuai kebutuhan.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Pisau-Rotary-Rotary-Blade-Traktor-Spare-Part-i.1366880042.42402696388",
  },
  {
    id: "hose-radiator",
    name: "Hose Radiator / Hydraulic L",
    code: "Radiator Hose",
    image: "shopee/hose-radiator.jpg",
    category: "Traktor Roda 4",
    description:
      "Selang radiator atau hidrolik berbentuk L untuk traktor roda empat. Cocokkan jalur dan ukurannya.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Hose-Radiator-Hydraulic-L-House-Traktor-Roda-4-Spare-Part-i.1366880042.43251921010",
  },
  {
    id: "rubber-track-550",
    name: "Rubber Track Crawler",
    code: "550.90.56",
    image: "shopee/rubber-track.jpg",
    category: "Traktor Crawler",
    description:
      "Rubber track ukuran 550.90.56 untuk traktor crawler. Konfirmasi ukuran track dan model unit Anda.",
    shopeeUrl:
      "https://shopee.co.id/HARFIA-Rubber-Track-Crawler-550.90.56-Traktor-Crawler-Spare-Part-i.1366880042.48752435223",
  },
];
const partCategories = [...new Set(parts.map((part) => part.category))];
const shopeeStore = "https://shopee.co.id/harfiamachinery";
const instagramUrl = "https://www.instagram.com/harfiamachinery/";
const facebookUrl = "https://www.facebook.com/share/g/1FooQaXA5Z/";
type Cart = Record<string, number>;
const phone = "628112879888";
const wa = (text: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
const initialMessage =
  "Halo Harfia, saya ingin berkonsultasi tentang mekanisasi pertanian dan perkebunan.";
const hotlineHref = "tel:08001798888";
const hotlineLabel = "0800 179 8888";
const whatsappLabel = "0811 2879 888";
function ServiceContacts() {
  return <div className="service-contact-channels" aria-label="Kontak layanan Harfia">
    <a href={hotlineHref}><Phone size={20} aria-hidden="true" /><span><small>Hotline</small><strong>{hotlineLabel}</strong></span></a>
    <a href={wa(initialMessage)} target="_blank" rel="noopener noreferrer"><MessageCircle size={21} aria-hidden="true" /><span><small>WhatsApp</small><strong>{whatsappLabel}</strong></span></a>
  </div>;
}
const asset = (s: string) => "/assets/" + s;
const heroSlides = [
  {
    image: "homepage/combine-863ce130-v2.jpeg",
    alt: "Combine harvester Harfia di sawah dengan operator dan pendamping",
    location: "PANEN BERSAMA HARFIA",
    caption: "Combine harvester Harfia di tengah hamparan sawah.",
  },
  {
    image: "homepage/pameran-1eb065ad.jpeg",
    alt: "Pengunjung melihat mesin pertanian Harfia di area pameran",
    location: "MENGENAL TEKNOLOGI HARFIA",
    caption: "Melihat lebih dekat mesin pertanian Harfia.",
  },
  {
    image: "homepage/panen-7f2b8346-v2.jpeg",
    alt: "Sejumlah combine harvester Harfia bekerja di hamparan sawah",
    location: "BERSAMA PETANI INDONESIA",
    caption: "Harfia hadir di tengah pekerjaan dan harapan petani.",
  },
  {
    image: "homepage/crawler-d04ddc65-v2.jpeg",
    alt: "Traktor crawler Harfia mengolah lahan sawah berair",
    location: "HARFIA DI LAPANGAN",
    caption: "Mekanisasi untuk lahan pertanian Indonesia.",
  },
] as const;
const dateLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
function Field({
  label,
  name,
  required = false,
  type = "text",
  placeholder = "",
  className = "",
  ...props
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  className?: string;
  [key: string]: unknown;
}) {
  return (
    <label className={`field ${className}`}>
      {label}
      {required ? " *" : ""}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={200}
        {...props}
      />
    </label>
  );
}
function Choice({
  label,
  name,
  values,
  required = true,
  value,
  onChange,
}: {
  label: string;
  name: string;
  values: string[];
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required ? " *" : ""}
      </label>
      <Select
        name={name}
        required={required}
        value={value}
        onValueChange={onChange}
      >
        <SelectTrigger id={name} className="select-trigger">
          <SelectValue placeholder="Pilih opsi" />
        </SelectTrigger>
        <SelectContent>
          {values.map((v) => (
            <SelectItem key={v} value={v}>
              {v}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
function Ready({
  message,
  onBack,
  kind = "permintaan",
}: {
  message: string;
  onBack: () => void;
  kind?: string;
}) {
  return (
    <div className="request-ready">
      <CheckCircle2 size={43} strokeWidth={1.5} />
      <h3>Detail {kind} siap dikirim.</h3>
      <p>
        Periksa ringkasan di bawah, lalu kirim melalui WhatsApp. Tim Harfia akan
        mengonfirmasi ketersediaan, biaya, dan jadwal. Permintaan belum terkirim
        sebelum Anda mengirim pesan di WhatsApp.
      </p>
      <div className="request-summary">{message}</div>
      <a
        className="btn"
        target="_blank"
        rel="noopener noreferrer"
        href={wa(message)}
      >
        Kirim melalui WhatsApp <ArrowUpRight size={17} />
      </a>
      <button className="text-link" type="button" onClick={onBack}>
        Kembali dan ubah detail
      </button>
    </div>
  );
}
function ServiceForm() {
  // Do not bake a date into static HTML; the live form uses the visitor's current date.
  const [minDate, setMinDate] = useState<string>();
  useEffect(() => { setMinDate(dateLocal()); }, []);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [machine, setMachine] = useState("");
  const [service, setService] = useState("");
  const [mode, setMode] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const val = (n: string) => String(f.get(n) || "").trim();
    if (!machine || !service || !mode) {
      setError("Pilih model mesin, jenis layanan, dan lokasi pengerjaan.");
      return;
    }
    if (val("date") < dateLocal()) {
      setError("Pilih tanggal hari ini atau setelahnya.");
      return;
    }
    if (!consent) {
      setError("Setujui penggunaan detail untuk menindaklanjuti permintaan.");
      return;
    }
    setError("");
    setMessage(
      `PERMINTAAN SERVIS HARFIA\n\nNama: ${val("name")}\nWhatsApp: ${val("phone")}\nPerusahaan / kelompok tani: ${val("company") || "—"}\nMesin: ${machine}\nModel / nomor seri: ${val("serial") || "Belum tersedia"}\nJenis layanan: ${service}\nPengerjaan: ${mode}\nLokasi: ${val("location")}\nTanggal pilihan: ${val("date")}\nKeluhan / kebutuhan: ${val("notes")}\n\nMohon konfirmasi cakupan layanan, biaya, dan ketersediaan jadwal. Tanggal di atas adalah permintaan, belum menjadi jadwal terkonfirmasi.`,
    );
  }
  return (
    <div className="service-form">
      {message ? (
        <Ready message={message} onBack={() => setMessage("")} kind="servis" />
      ) : (
        <form onSubmit={submit}>
          <h2 className="form-title">Ceritakan kebutuhan mesin Anda</h2>
          <div className="form-grid">
            <Field
              label="Nama lengkap"
              name="name"
              required
              placeholder="Nama Anda"
              autoComplete="name"
            />
            <Field
              label="Nomor WhatsApp"
              name="phone"
              required
              type="tel"
              placeholder="08xxxxxxxxxx"
              pattern="[+]?[0-9]{8,15}"
              autoComplete="tel"
            />
            <Field
              label="Perusahaan / kelompok tani"
              name="company"
              placeholder="Opsional"
              className="span-2"
            />
            <Choice
              label="Jenis mesin"
              name="machine"
              values={[
                "Traktor roda empat",
                "Crawler tractor",
                "Combine harvester",
                "Implement",
                "Mesin lainnya",
              ]}
              value={machine}
              onChange={setMachine}
            />
            <Field
              label="Model / nomor seri"
              name="serial"
              placeholder="Contoh: X50 / nomor seri unit"
            />
            <Choice
              label="Jenis layanan"
              name="service"
              values={[
                "Perawatan berkala",
                "Pemeriksaan / diagnosis",
                "Perbaikan mesin",
                "Pemasangan suku cadang",
              ]}
              value={service}
              onChange={setService}
            />
            <Choice
              label="Lokasi pengerjaan"
              name="mode"
              values={[
                "Kunjungan teknisi ke lokasi",
                "Bawa mesin ke workshop",
                "Konsultasikan dengan tim Harfia",
              ]}
              value={mode}
              onChange={setMode}
            />
            <Field
              label="Kota / kabupaten dan alamat unit"
              name="location"
              required
              placeholder="Alamat lokasi mesin"
              className="span-2"
            />
            <Field
              label="Tanggal yang diinginkan"
              name="date"
              required
              type="date"
              min={minDate}
              className="span-2"
            />
            <label className="field span-2">
              Keluhan / kebutuhan *
              <textarea
                name="notes"
                required
                maxLength={1500}
                placeholder="Jelaskan kondisi mesin, jam kerja, atau servis yang dibutuhkan."
              />
            </label>
          </div>
          <label className="consent">
            <Checkbox
              checked={consent}
              onCheckedChange={(v) => setConsent(v === true)}
              aria-label="Persetujuan penggunaan data servis"
            />
            <span>
              Saya bersedia detail ini digunakan oleh tim Harfia untuk
              menindaklanjuti permintaan servis.
            </span>
          </label>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <p className="form-note">
            Jadwal, cakupan lokasi, dan biaya akan dikonfirmasi oleh tim layanan
            sebelum pengerjaan.
          </p>
          <div className="form-submit">
            <button className="btn" type="submit">
              Tinjau permintaan servis <ArrowRight size={17} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
export default function Harfia({ view = "home" }: { view?: View }) {
  const [consult, setConsult] = useState("");
  const [mobile, setMobile] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Cart>({});
  const [cartReady, setCartReady] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [partCategory, setPartCategory] = useState("all");
  const [consultReady, setConsultReady] = useState("");
  const [cartConsent, setCartConsent] = useState(false);
  const [cartError, setCartError] = useState("");
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  useEffect(() => {
    if (view !== "home" || heroPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setHeroSlide((current) => (current + 1) % heroSlides.length),
      6000,
    );
    return () => window.clearTimeout(timer);
  }, [view, heroSlide, heroPaused]);
  useEffect(() => {
    try {
      const c = JSON.parse(
        localStorage.getItem("harfia-parts-cart-v1") || "{}",
      );
      const cleaned: Cart = {};
      for (const p of parts) {
        const q = c[p.id];
        if (Number.isInteger(q) && q > 0 && q <= 99) cleaned[p.id] = q;
      }
      setCart(cleaned);
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem("harfia-parts-cart-v1", JSON.stringify(cart));
      } catch {}
    }
  }, [cart, hydrated]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  function addPart(id: string, quantity = 1) {
    if (
      !parts.some((p) => p.id === id) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 99
    )
      throw new Error("Part atau jumlah tidak valid.");
    setCart((c) => ({ ...c, [id]: Math.min(99, (c[id] || 0) + quantity) }));
    setCartReady("");
    toast.success("Suku cadang ditambahkan ke keranjang", {
      action: { label: "Lihat", onClick: () => setCartOpen(true) },
    });
  }
  useEffect(() => {
    const context = (
      document as unknown as {
        modelContext?: {
          registerTool: (
            tool: unknown,
            options: { signal: AbortSignal },
          ) => Promise<void> | void;
        };
      }
    ).modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    const tools = [
      {
        name: "search_harfia_catalog",
        description:
          "Search the visible Harfia machinery and spare part catalog by name or category. Returns matching catalog records; does not submit orders.",
        inputSchema: {
          type: "object",
          properties: { query: { type: "string" } },
          required: ["query"],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true, untrustedContentHint: false },
        execute: async (input: unknown) => {
          const q = (input as { query?: unknown })?.query;
          if (typeof q !== "string" || q.length > 200)
            throw new Error("Query harus berupa teks maksimal 200 karakter.");
          return {
            products: products
              .filter((p) =>
                (p.name + " " + p.type).toLowerCase().includes(q.toLowerCase()),
              )
              .map((p) => ({ id: p.id, name: p.name, type: p.type })),
            parts: parts
              .filter((p) =>
                (p.name + " " + p.category)
                  .toLowerCase()
                  .includes(q.toLowerCase()),
              )
              .map((p) => ({
                id: p.id,
                name: p.name,
                price: "Konfirmasi dengan Harfia",
              })),
          };
        },
      },
      {
        name: "stage_harfia_spare_parts",
        description:
          "Add spare parts to the visible local shopping cart and open it for customer review. Does not place an order or send a WhatsApp message.",
        inputSchema: {
          type: "object",
          properties: {
            items: {
              type: "array",
              minItems: 1,
              maxItems: 20,
              items: {
                type: "object",
                properties: {
                  id: { type: "string", enum: parts.map((p) => p.id) },
                  quantity: { type: "integer", minimum: 1, maximum: 99 },
                },
                required: ["id", "quantity"],
                additionalProperties: false,
              },
            },
          },
          required: ["items"],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: false, untrustedContentHint: false },
        execute: async (input: unknown) => {
          const items = (
            input as { items?: Array<{ id: string; quantity: number }> }
          )?.items;
          if (
            !Array.isArray(items) ||
            items.length < 1 ||
            items.length > 20 ||
            items.some(
              (i) =>
                !parts.some((p) => p.id === i.id) ||
                !Number.isInteger(i.quantity) ||
                i.quantity < 1 ||
                i.quantity > 99,
            )
          )
            throw new Error("Daftar part atau jumlah tidak valid.");
          setCart((c) => {
            const next = { ...c };
            items.forEach(
              (i) =>
                (next[i.id] = Math.min(99, (next[i.id] || 0) + i.quantity)),
            );
            return next;
          });
          setCartReady("");
          setCartOpen(true);
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
          return { status: "staged_for_review", items, orderSubmitted: false };
        },
      },
    ];
    for (const t of tools) {
      try {
        Promise.resolve(
          context.registerTool(t, { signal: lifecycle.signal }),
        ).catch(() => {});
      } catch {}
    }
    return () => lifecycle.abort();
  }, []);
  function changeQty(id: string, delta: number) {
    setCart((c) => {
      const n = { ...c };
      const v = (n[id] || 0) + delta;
      if (v <= 0) delete n[id];
      else n[id] = Math.min(99, v);
      return n;
    });
    setCartReady("");
  }
  function openConsult(topic: string) {
    setConsultReady("");
    setConsult(topic);
  }
  function cartSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!cartConsent) {
      setCartError("Setujui penggunaan detail pesanan untuk melanjutkan.");
      return;
    }
    const f = new FormData(e.currentTarget);
    const val = (n: string) => String(f.get(n) || "").trim();
    if (!count) return;
    setCartError("");
    setCartReady(
      `PERMINTAAN PESANAN SUKU CADANG HARFIA\n\n${parts
        .filter((p) => cart[p.id])
        .map((p) => `• ${p.name} — ${cart[p.id]} pcs`)
        .join(
          "\n",
        )}\n\nNama: ${val("name")}\nWhatsApp: ${val("phone")}\nModel / nomor seri unit: ${val("machine")}\nTujuan pengiriman: ${val("address")}\nCatatan: ${val("notes") || "—"}\n\nMohon konfirmasi kecocokan part, stok, harga, ongkos kirim, serta total pembayaran sebelum pesanan diproses.`,
    );
  }
  function consultSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const val = (n: string) => String(f.get(n) || "").trim();
    setConsultReady(
      `KONSULTASI HARFIA\n\nTopik: ${consult}\nNama: ${val("name")}\nWhatsApp: ${val("phone")}\nPerusahaan / kelompok tani: ${val("company") || "—"}\nLokasi: ${val("location")}\nKebutuhan: ${val("needs")}\n\nMohon hubungi saya untuk membahas kebutuhan dan pilihan yang sesuai.`,
    );
  }
  const nav = (
    <>
      <a href="/produk" aria-current={view === "products" ? "page" : undefined} className={view === "products" ? "active" : ""}>
        Produk
      </a>
      <a href="/#solusi">Solusi Lahan</a>
      <a href="/suku-cadang" aria-current={view === "parts" ? "page" : undefined} className={view === "parts" ? "active" : ""}>
        Suku Cadang
      </a>
      <a href="/servis" aria-current={view === "service" ? "page" : undefined} className={view === "service" ? "active" : ""}>
        Layanan Servis
      </a>
      <a href="/#berita">Berita</a>
      <a href="/#tentang" className={view === "sustainability" || view === "human-capital" ? "active" : ""}>Tentang Harfia</a>
    </>
  );
  return (
    <>
      <Toaster position="bottom-center" richColors />
      <a className="skip-link" href="#main">
        Langsung ke konten
      </a>
      <div className="utility">
        <div className="wrap">
          <div className="utility-left">
            <span className="flag" /> Merek Indonesia. Tumbuh bersama bangsa.
          </div>
          <div className="utility-right">
            <span>PT. Harfia Construction Machinery</span>
            <a href={hotlineHref}>Hotline <strong>{hotlineLabel}</strong></a>
            <a href={wa(initialMessage)} target="_blank" rel="noopener noreferrer">WhatsApp <strong>{whatsappLabel}</strong></a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="wrap nav">
          <a href="/" className="brand" aria-label="Harfia Machinery — Beranda">
            <img
              src={asset("brand/harfia-slogan-dark.png")}
              alt="HARFIA — Driving the Future of Farming"
              width={2123}
              height={741}
            />
          </a>
          <nav className="navlinks" aria-label="Navigasi utama">
            {nav}
          </nav>
          <div className="nav-actions">
            <HarfiaJingleButton />
            <button
              className="icon-button"
              onClick={() => setCartOpen(true)}
              aria-label={`Keranjang suku cadang, ${count} item`}
            >
              <ShoppingBag size={21} />
              {count > 0 && <span className="cart-count">{count}</span>}
            </button>
            <button
              className="btn btn-small"
              onClick={() => openConsult("Konsultasi produk")}
            >
              Hubungi Kami <ArrowUpRight size={15} />
            </button>
            <Sheet open={mobile} onOpenChange={setMobile}>
              <SheetTrigger asChild>
                <button className="icon-button mobile-menu" aria-label="Buka menu">
                  <Menu size={24} />
                </button>
              </SheetTrigger>
              <SheetContent className="mobile-sheet">
                <SheetHeader>
                  <SheetTitle>Harfia Machinery</SheetTitle>
                  <SheetDescription>Pertanian & Perkebunan</SheetDescription>
                </SheetHeader>
                <nav aria-label="Navigasi seluler" onClick={event => {
                  if (event.target instanceof Element && event.target.closest("a")) setMobile(false);
                }}>{nav}</nav>
                <ServiceContacts />
                <button className="btn" onClick={() => {
                  setMobile(false);
                  openConsult("Konsultasi produk");
                }}>Hubungi Kami</button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {view === "home" && (
          <>
            <section className="hero hero-presidential">
              <div className="hero-slides" aria-live="off">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.image}
                    className={`hero-slide ${index === heroSlide ? "is-active" : ""}`}
                    style={
                      {
                        "--hero-image": `url(${asset(slide.image)})`,
                      } as CSSProperties
                    }
                    aria-hidden={index !== heroSlide}
                  >
                    <img
                      src={asset(slide.image)}
                      alt={index === heroSlide ? slide.alt : ""}
                      fetchPriority={index === 0 ? "high" : "auto"}
                    />
                  </div>
                ))}
              </div>
              <div className="wrap">
                <div className="hero-main">
                <p className="eyebrow">Mekanisasi pertanian & perkebunan</p>
                <h1>
                  Dari tanah Indonesia.
                  <br />
                  <span>Untuk masa depan.</span>
                </h1>
                <p className="hero-copy">
                  Mekanisasi yang andal dan ekonomis.
                  <br />
                  Mesin, suku cadang, dan layanan untuk mendukung produktivitas
                  petani serta pelaku usaha Indonesia.
                </p>
                <div className="hero-actions">
                  <a className="btn" href="/produk">
                    Jelajahi Produk <ArrowRight size={17} />
                  </a>
                  <button
                    className="btn btn-ghost-light"
                    onClick={() => openConsult("Solusi untuk lahan saya")}
                  >
                    Temukan Solusi Anda <ArrowUpRight size={17} />
                  </button>
                </div>
                <a className="x50-hero-link" href="/produk?x50=putar">Lihat X50 360°</a>
                </div>
                <div className="hero-slide-meta">
                <p className="hero-photo-credit">
                  <span>{heroSlides[heroSlide].location}</span>
                  {heroSlides[heroSlide].caption}
                </p>
                <div className="hero-controls">
                <div className="hero-dots" aria-label="Pilih foto utama">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.image}
                      type="button"
                      className={index === heroSlide ? "is-active" : ""}
                      onClick={() => setHeroSlide(index)}
                      aria-label={`Tampilkan foto ${index + 1}: ${slide.location}`}
                      aria-current={index === heroSlide ? "true" : undefined}
                    />
                  ))}
                </div>
                <button
                  className="hero-pause"
                  type="button"
                  onClick={() => setHeroPaused((paused) => !paused)}
                  aria-label={heroPaused ? "Lanjutkan slideshow" : "Jeda slideshow"}
                >
                  {heroPaused ? <Play size={16} /> : <Pause size={16} />}
                </button>
                </div>
                </div>
                <div className="hero-foot">
                  <p>
                    <span className="flag" /> DARI INDONESIA, MELANGKAH KE DUNIA
                  </p>
                  <span>AGRICULTURE & PLANTATION</span>
                </div>
              </div>
            </section>
            <section className="quick-links" aria-label="Akses cepat">
              <div className="wrap quick-grid">
                <a className="quick" href="/produk">
                  <Tractor size={34} />
                  <div>
                    <h3>Temukan Mesin Anda</h3>
                    <p>Solusi untuk setiap kebutuhan lahan</p>
                  </div>
                  <ArrowRight size={19} />
                </a>
                <a className="quick" href="/suku-cadang">
                  <Package size={33} />
                  <div>
                    <h3>Pesan Suku Cadang</h3>
                    <p>Jaga performa, lanjutkan pekerjaan</p>
                  </div>
                  <ArrowRight size={19} />
                </a>
                <a className="quick" href="/servis">
                  <Wrench size={32} />
                  <div>
                    <h3>Jadwalkan Servis</h3>
                    <p>Dukungan teknis untuk mesin Anda</p>
                  </div>
                  <ArrowRight size={19} />
                </a>
              </div>
            </section>
            <section className="section" id="produk">
              <div className="wrap">
                <div className="section-head">
                  <div>
                    <p className="eyebrow">Mesin yang menggerakkan kemajuan</p>
                    <h2>
                      Kerja lebih tangguh.
                      <br className="mobile-break" /> Hasil lebih jauh.
                    </h2>
                  </div>
                  <a href="/produk" className="text-link">
                    Lihat semua produk <ArrowRight size={17} />
                  </a>
                </div>
                <ProductCatalog compact onRetail={openConsult} />
                <p className="assurance">
                  <ShieldCheck size={15} /> Konsultasi pemilihan unit,
                  ketersediaan suku cadang, dan dukungan purna jual.
                </p>
              </div>
            </section>
            <section id="solusi" className="sector-section">
              <div className="wrap">
                <div className="sector-heading">
                  <div>
                    <p className="eyebrow">
                      Lahan berbeda. Komitmen yang sama.
                    </p>
                    <h2>
                      Solusi yang memahami
                      <br />
                      cara Anda bekerja.
                    </h2>
                  </div>
                  <p>
                    Dari sawah milik keluarga hingga perkebunan korporasi.
                    Temukan kombinasi mesin dan implement yang sesuai dengan
                    komoditas, kondisi lahan, dan skala usaha Anda.
                  </p>
                </div>
                <figure className="sector-field-photo">
                  <img src={asset("field/armada-traktor.jpeg")} alt="Armada traktor Harfia berbaris di lahan pertanian yang telah diolah" width={1276} height={655} loading="lazy" />
                  <figcaption>Armada traktor Harfia di lahan pertanian.</figcaption>
                </figure>
                <div className="sector-grid">
                  {[
                    {
                      n: "01",
                      name: "Pertanian Padi",
                      desc: "Dari pengolahan tanah hingga panen. Dukung setiap musim dengan traktor, combine harvester, dan implement yang tepat.",
                      Icon: Wheat,
                    },
                    {
                      n: "02",
                      name: "Perkebunan Tebu",
                      desc: "Rencanakan mekanisasi pengolahan lahan dan perawatan tanaman sesuai jarak tanam serta kebutuhan operasional kebun.",
                      Icon: Sprout,
                    },
                    {
                      n: "03",
                      name: "Perkebunan Sawit",
                      desc: "Diskusikan kebutuhan traktor dan implement untuk mendukung pekerjaan kebun sesuai kondisi medan dan skala armada.",
                      Icon: Leaf,
                    },
                  ].map((s) => (
                    <div className="sector-card" key={s.name}>
                      <div className="sector-top">
                        <span>{s.n} / SOLUSI KOMODITAS</span>
                        <s.Icon size={31} strokeWidth={1.2} />
                      </div>
                      <h3>{s.name}</h3>
                      <p>{s.desc}</p>
                      <button onClick={() => openConsult(s.name)}>
                        Diskusikan kebutuhan <ArrowUpRight size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section
              className="section national-moments"
              id="berita"
              aria-labelledby="national-moments-title"
            >
              <div className="wrap">
                <div className="section-head national-head">
                  <div>
                    <p className="eyebrow">
                      Berita & kegiatan Harfia
                    </p>
                    <h2 id="national-moments-title">
                      Mesin Indonesia.
                      <br />
                      Hadir untuk negeri.
                    </h2>
                  </div>
                  <p className="section-description">
                    Penghargaan dan kiprah Harfia dalam mekanisasi pertanian
                    bersama petani dan pemerintah.
                  </p>
                </div>
                <article className="award-news" aria-labelledby="award-news-title">
                  <figure className="award-news-photo">
                    <img
                      src={asset("news/harfia-liputan6-award-2025-v2.jpeg")}
                      alt="Dokumentasi penyerahan Anugerah Inspiratif Liputan6 2025 kepada Harfia Construction Machinery"
                      width={657}
                      height={900}
                      loading="lazy"
                    />
                    <figcaption>Dokumentasi Harfia · Anugerah Liputan6 2025</figcaption>
                  </figure>
                  <div className="award-news-copy">
                    <p className="award-news-label">Penghargaan nasional</p>
                    <time dateTime="2025-10-16">16 Oktober 2025 · Jakarta</time>
                    <h3 id="award-news-title">Harfia raih Anugerah Inspiratif Liputan6 2025.</h3>
                    <p>
                      PT Harfia Construction Machinery menerima penghargaan
                      kategori Swasembada Pangan sebagai Penyedia Transformasi
                      Pertanian Terintegrasi di Indonesia.
                    </p>
                    <p>
                      Penghargaan diserahkan oleh Menteri Koordinator Bidang
                      Pangan Zulkifli Hasan kepada Direktur Harfia, Suhardi,
                      pada acara di SCTV Tower, Senayan City, Jakarta.
                    </p>
                    <a
                      className="btn"
                      href="https://www.liputan6.com/bisnis/read/6189470/pt-harfia-construction-machinery-raih-anugerah-inspiratif-liputan6-2025-atas-dukungan-untuk-swasembada-pangan-nasional"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Baca Liputan di Liputan6.com <ArrowUpRight size={17} />
                    </a>
                    <small>Liputan diterbitkan 19 Oktober 2025.</small>
                  </div>
                </article>
                <div className="moment-grid">
                  <article className="moment-card">
                    <div className="moment-image moment-image-landscape">
                      <img
                        src={asset("prabowo-merauke.jpg")}
                        alt="Presiden Prabowo Subianto mencoba Combine Harvester Harfia di Merauke"
                        loading="lazy"
                      />
                    </div>
                    <div className="moment-copy">
                      <span>MERAUKE · 3 NOVEMBER 2024</span>
                      <h3>
                        Presiden Prabowo mencoba Combine Harvester Harfia di
                        Merauke.
                      </h3>
                      <p>
                        Kunjungan ke sentra pertanian Merauke menegaskan peran
                        mekanisasi modern dalam mendukung swasembada pangan
                        nasional.
                      </p>
                      <a
                        className="text-link"
                        href="https://harfiamachinery.com/nasional-kompas-com-prabowo-tinjau-panen-padi-di-merauke-naik-mesin-combine-harvester-bareng-warga/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat dokumentasi <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </article>
                  <article className="moment-card">
                    <div className="moment-image">
                      <img
                        src={asset("prabowo-harfia.jpg")}
                        alt="Presiden Prabowo Subianto mengoperasikan Combine Harvester Harfia di Majalengka"
                        loading="lazy"
                      />
                    </div>
                    <div className="moment-copy">
                      <span>MAJALENGKA · 7 APRIL 2025</span>
                      <h3>
                        Presiden Prabowo mengoperasikan Combine Harvester
                        Harfia.
                      </h3>
                      <p>
                        Panen Raya Padi Serentak menjadi momentum nyata
                        mekanisasi pertanian nasional di tengah petani
                        Indonesia.
                      </p>
                      <a
                        className="text-link"
                        href="https://harfiamachinery.com/prabowo-di-panen-raya-majalengka/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat dokumentasi <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </article>
                  <article className="moment-card">
                    <div className="moment-image moment-image-wide">
                      <img
                        src={asset("jokowi-harfia.jpeg")}
                        alt="Presiden Joko Widodo meninjau pompanisasi dengan mesin Tanaka Harfia di Semarang"
                        loading="lazy"
                      />
                    </div>
                    <div className="moment-copy">
                      <span>SEMARANG · 19 JUNI 2024</span>
                      <h3>
                        Presiden Jokowi meninjau pompanisasi dengan mesin Tanaka
                        Harfia.
                      </h3>
                      <p>
                        Mesin penggerak Tanaka Harfia hadir mendukung
                        pompanisasi untuk menjaga produktivitas lahan pertanian.
                      </p>
                      <a
                        className="text-link"
                        href="https://harfiamachinery.com/presiden-jokowi-tinjau-pompanisasi-di-semarang-mesin-tanaka-harfia-dukung-produktivitas-pangan/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat dokumentasi <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </article>
                </div>
                <div className="social-proof">
                  <div>
                    <span>IKUTI HARFIA</span>
                    <p>
                      Berita lapangan, video produk, dan komunitas petani.
                    </p>
                  </div>
                  <div className="social-links" aria-label="Media sosial Harfia">
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Harfia Machinery"
                    >
                      <Camera size={18} />
                      <span>Instagram</span>
                      <small>@harfiamachinery</small>
                    </a>
                    <a
                      href={youtubeChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube Harfia Construction Machinery"
                    >
                      <Play size={19} />
                      <span>YouTube</span>
                      <small>Harfia Construction Machinery</small>
                    </a>
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook Komunitas Petani Harfia"
                    >
                      <Users size={18} />
                      <span>Facebook</span>
                      <small>Komunitas Petani Harfia</small>
                    </a>
                  </div>
                </div>
              </div>
            </section>
            <VideoGallery />
            <section className="section">
              <div className="wrap">
                <div className="section-head">
                  <div>
                    <p className="eyebrow">Selalu mendampingi</p>
                    <h2>
                      Produktivitas tidak berhenti
                      <br />
                      setelah pembelian.
                    </h2>
                  </div>
                  <p className="section-description">
                    Dukungan untuk menjaga mesin Anda
                    <br />
                    tetap siap menghadapi pekerjaan berikutnya.
                  </p>
                </div>
                <div className="support-grid">
                  <div className="support-card">
                    <Package size={43} />
                    <div>
                      <h3>Suku cadang yang tepat.</h3>
                      <p>
                        Cari kebutuhan mesin, tambahkan ke keranjang, dan pesan
                        dengan bantuan tim Harfia. Kecocokan part kami
                        konfirmasi sebelum pembelian.
                      </p>
                      <a className="text-link" href="/suku-cadang">
                        Belanja suku cadang <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                  <div className="support-card">
                    <Wrench size={41} />
                    <div>
                      <h3>Servis, lebih mudah.</h3>
                      <p>
                        Ajukan perawatan berkala atau perbaikan. Ceritakan
                        kondisi unit dan pilih tanggal yang Anda inginkan untuk
                        dikonfirmasi tim layanan.
                      </p>
                      <a className="text-link" href="/servis">
                        Ajukan layanan servis <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
                <HarfiaCareSummary />
              </div>
            </section>
            <section id="jaringan" className="section branch-section">
              <div className="wrap">
                <div className="section-head branch-heading">
                  <div>
                    <p className="eyebrow">Jaringan layanan nasional</p>
                    <h2>
                      {branches.length} lokasi cabang.
                      <br />
                      Lebih dekat dengan Anda.
                    </h2>
                  </div>
                  <p className="section-description">
                    Hadir di {branchProvinceCount} provinsi, dari Aceh hingga Papua Selatan.
                    Temukan cabang dan kantor perwakilan Harfia untuk kebutuhan
                    unit, suku cadang, dan layanan purnajual.
                  </p>
                </div>
                <div className="branch-map-shell">
                  <div className="branch-map-scroll" role="region" aria-label="Peta cabang Harfia; geser untuk melihat seluruh wilayah" tabIndex={0}>
                  <div className="branch-map" aria-label="Peta cabang Harfia di Indonesia">
                    <img
                      src={asset("indonesia-location-map.svg")}
                      alt={`Peta Indonesia dengan ${branches.length} lokasi cabang dan perwakilan Harfia`}
                      loading="lazy"
                    />
                    <svg className="branch-connectors" viewBox="0 0 1200 459.574" preserveAspectRatio="none" aria-hidden="true">
                      {branches.map(branch => <g key={branch.number}>
                        <line x1={branch.x * 12} y1={branch.y * 4.59574} x2={branch.labelX * 12} y2={branch.labelY * 4.59574} />
                        <circle cx={branch.x * 12} cy={branch.y * 4.59574} r="3" />
                      </g>)}
                    </svg>
                    <div className="branch-markers">
                      {branches.map((branch, index) => (
                        <a
                          className="branch-marker"
                          key={branch.name}
                          href={branch.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={
                            {
                              "--branch-x": `${branch.labelX}%`,
                              "--branch-y": `${branch.labelY}%`,
                            } as CSSProperties
                          }
                          aria-label={`Buka lokasi cabang ${branch.name} di Google Maps`}
                        >
                          <span>{index + 1}</span>
                          <strong>{branch.name}</strong>
                        </a>
                      ))}
                    </div>
                  </div>
                  </div>
                  <div className="branch-map-note">
                    <MapPin size={17} /> <span>Nomor mengikuti daftar cabang. Peta menunjukkan area lokasi; klik nomor atau alamat untuk mencarinya di Google Maps.<span className="branch-mobile-hint"> Geser peta ke samping untuk melihat seluruh Indonesia.</span></span>
                  </div>
                </div>
                <div className="branch-list">
                  {branches.map((branch, index) => (
                    <article className="branch-card" key={branch.name}>
                      <span className="branch-number">{String(branch.number).padStart(2, "0")}</span>
                      <div>
                        <a className="branch-address-link" href={branch.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Cari cabang ${branch.name} di Google Maps`}>
                          <strong>{branch.name}</strong>
                          <small>{branch.region}</small>
                          <p>{branch.address}</p>
                          <span className="branch-map-link">Cari di Google Maps <ArrowUpRight size={15} /></span>
                        </a>
                        {branch.phone && <a className="branch-phone" href={branch.phoneHref}><Phone size={14} />{branch.phone}</a>}
                      </div>
                    </article>
                  ))}
                </div>
                <p className="map-credit">
                  Peta dasar: <a href="https://commons.wikimedia.org/wiki/File:Indonesia_location_map.svg" target="_blank" rel="noopener noreferrer">Uwe Dedering / Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>. Penanda lokasi ditambahkan oleh Harfia.
                </p>
              </div>
            </section>
            <BrandPurpose onConsult={openConsult} />
            <StakeholderSummary />
          </>
        )}
        {view === "products" && (
          <>
            <div className="page-heading">
              <div className="wrap">
                <div className="breadcrumb">
                  <a href="/">Beranda</a>
                  <ChevronRight size={13} />
                  Produk
                </div>
                <p className="eyebrow">Harfia agriculture & plantation</p>
                <h1>Mesin untuk langkah maju Anda.</h1>
                <p>
                  Empat unit utama Harfia: X50, X50 Pro, HRC 105, dan XCT 105,
                  dilengkapi pilihan implement. Temukan mesin Anda, lalu pilih
                  pembelian retail atau pengadaan melalui INAPROC.
                </p>
              </div>
            </div>
            <section className="section catalog-page">
              <div className="wrap">
                <ProductCatalog onRetail={openConsult} />
                <div className="shop-help">
                  <Tractor size={33} />
                  <div>
                    <strong>Belum yakin unit yang tepat?</strong>
                    <p>
                      Ceritakan komoditas, luas lahan, dan kebutuhan pekerjaan
                      Anda.
                    </p>
                  </div>
                  <button
                    className="btn btn-small"
                    onClick={() => openConsult("Pemilihan mesin")}
                  >
                    Konsultasi Produk <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
        {view === "parts" && (
          <>
            <div className="page-heading">
              <div className="wrap">
                <div className="breadcrumb">
                  <a href="/">Beranda</a>
                  <ChevronRight size={13} />
                  Suku Cadang
                </div>
                <p className="eyebrow">Dukungan untuk setiap jam kerja</p>
                <h1>Suku cadang lebih lengkap, mesin terus bekerja.</h1>
                <p>
                  Pilih suku cadang Harfia dari Machinery Express. Beli langsung
                  melalui Shopee atau masukkan ke keranjang untuk memastikan
                  kecocokan part bersama tim Harfia.
                </p>
              </div>
            </div>
            <section className="section catalog-page">
              <div className="wrap">
                <div className="shopee-banner">
                  <div className="shopee-mark" aria-hidden="true">
                    <ShoppingBag size={25} />
                  </div>
                  <div>
                    <span>TOKO RESMI DI SHOPEE</span>
                    <strong>Machinery Express</strong>
                    <p>
                      Jelajahi 200+ produk Harfia. Harga dan stok terbaru dapat
                      dilihat langsung di Shopee.
                    </p>
                  </div>
                  <a
                    className="btn shopee-store-button"
                    href={shopeeStore}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buka Toko Shopee <ArrowUpRight size={17} />
                  </a>
                </div>
                <div className="shop-toolbar">
                  <label className="searchbox">
                    <Search size={19} />
                    <input
                      aria-label="Cari suku cadang"
                      placeholder="Cari nama atau kode part..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    {query && (
                      <button
                        className="icon-button"
                        onClick={() => setQuery("")}
                        aria-label="Hapus pencarian"
                      >
                        <X size={15} />
                      </button>
                    )}
                  </label>
                  <span className="shop-count" aria-live="polite">
                    {
                      parts.filter(
                        (p) =>
                          (p.name + " " + p.code + " " + p.category)
                            .toLowerCase()
                            .includes(query.toLowerCase()) &&
                          (partCategory === "all" ||
                            p.category === partCategory),
                      ).length
                    }{" "}
                    suku cadang
                  </span>
                </div>
                <Tabs value={partCategory} onValueChange={setPartCategory}>
                  <TabsList
                    className="catalog-tabs"
                    aria-label="Kategori suku cadang"
                  >
                    <TabsTrigger value="all">Semua Suku Cadang</TabsTrigger>
                    {partCategories.map((c) => (
                      <TabsTrigger key={c} value={c}>
                        {c}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  <TabsContent value={partCategory}>
                    <div className="parts-grid">
                      {parts
                        .filter(
                          (p) =>
                            (p.name + " " + p.code + " " + p.category)
                              .toLowerCase()
                              .includes(query.toLowerCase()) &&
                            (partCategory === "all" ||
                              p.category === partCategory),
                        )
                        .map((p) => (
                          <article className="product-card" key={p.id}>
                            <div className={`part-image part-${p.id}`}>
                              <img src={asset(p.image)} alt={p.name} />
                            </div>
                            <div className="part-copy">
                              <span className="product-type">
                                {p.category} · {p.code}
                              </span>
                              <h3>{p.name}</h3>
                              <p>{p.description}</p>
                              <div className="part-bottom">
                                <span className="price-request">Cek harga &amp; stok di Shopee</span>
                                <div className="part-actions">
                                  <button
                                    className="part-cart-button"
                                    onClick={() => addPart(p.id)}
                                    aria-label={`Tambah ${p.name} ke keranjang`}
                                    title="Tambah ke keranjang konsultasi"
                                  >
                                    <Plus size={17} />
                                  </button>
                                  <a
                                    className="btn btn-small shopee-product-button"
                                    href={p.shopeeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Lihat di Shopee <ArrowUpRight size={15} />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </article>
                        ))}
                      {!parts.some(
                        (p) =>
                          (p.name + " " + p.code + " " + p.category)
                            .toLowerCase()
                            .includes(query.toLowerCase()) &&
                          (partCategory === "all" ||
                            p.category === partCategory),
                      ) && (
                        <div className="empty-state">
                          <Search size={30} style={{ margin: "auto" }} />
                          <h3>Suku cadang belum ditemukan</h3>
                          <p>
                            Coba kata kunci lain atau minta bantuan tim Harfia.
                          </p>
                          <button
                            className="btn btn-outline"
                            onClick={() => {
                              setQuery("");
                              setPartCategory("all");
                            }}
                          >
                            Tampilkan semua
                          </button>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
                <div className="shop-help">
                  <MessageCircle size={32} />
                  <div>
                    <strong>Butuh part yang belum ada di katalog?</strong>
                    <p>
                      Siapkan model mesin, nomor seri, dan foto part. Tim kami
                      akan membantu mencarinya.
                    </p>
                  </div>
                  <a
                    className="btn btn-small"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={wa(
                      "Halo Harfia, saya ingin mencari suku cadang yang belum tercantum di katalog. Saya akan mengirim model unit, nomor seri, dan foto part.",
                    )}
                  >
                    Tanya Tim Spare Part <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
        {view === "service" && (
          <>
            <div className="page-heading">
              <div className="wrap">
                <div className="breadcrumb">
                  <a href="/">Beranda</a>
                  <ChevronRight size={13} />
                  Layanan Servis
                </div>
                <p className="eyebrow">Harfia after sales</p>
                <h1>
                  Kami bantu mesin Anda
                  <br />
                  kembali bekerja.
                </h1>
                <p>
                  Ajukan perawatan atau perbaikan mesin pertanian dan
                  perkebunan. Sampaikan kebutuhan Anda, tim Harfia akan membantu
                  langkah selanjutnya.
                </p>
                <div className="care-heading-actions">
                  <a className="btn" href="#ajukan-servis">Ajukan servis <ArrowRight size={17} /></a>
                  <a className="text-link" href="#care-360">Kenali Harfia Care 360 <ArrowRight size={16} /></a>
                </div>
              </div>
            </div>
            <HarfiaCare onConsult={openConsult} />
            <section id="ajukan-servis" className="section">
              <div className="wrap service-layout">
                <aside className="service-aside">
                  <h2>
                    Perawatan terencana.
                    <br />
                    Kerja lebih tenang.
                  </h2>
                  <p>
                    Dari perawatan rutin hingga pemeriksaan gangguan, mulai
                    dengan detail unit dan kondisi mesin Anda.
                  </p>
                  <ServiceContacts />
                  <div className="service-steps">
                    {[
                      {
                        title: "Lengkapi detail unit",
                        desc: "Sertakan model, nomor seri jika tersedia, jam operasi, dan lokasi mesin.",
                      },
                      {
                        title: "Konsultasi dengan teknisi",
                        desc: "Kirim permintaan lewat WhatsApp untuk pemeriksaan awal, biaya, dan penjadwalan.",
                      },
                      {
                        title: "Konfirmasi pengerjaan",
                        desc: "Tim Harfia mengonfirmasi jadwal dan layanan sebelum teknisi bekerja.",
                      },
                    ].map((s, i) => (
                      <div className="service-step" key={s.title}>
                        <span className="step-num">0{i + 1}</span>
                        <div>
                          <h3>{s.title}</h3>
                          <p>{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </aside>
                <ServiceForm />
              </div>
            </section>
          </>
        )}
        {view === "sustainability" && <SustainabilityPage onConsult={openConsult} />}
        {view === "human-capital" && <HumanCapitalPage onConsult={openConsult} />}
      </main>
      <section className="cta">
        <div className="wrap cta-inner">
          <div>
            <h2>Bersama Harfia Membangun Negeri</h2>
            <p>
              Diskusikan kebutuhan mesin, pengadaan armada, atau kemitraan Anda
              bersama Harfia.
            </p>
          </div>
          <button
            className="btn btn-white"
            onClick={() => openConsult("Konsultasi dan kemitraan")}
          >
            Bicara dengan Tim Kami <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <img
                className="footer-logo"
                src={asset("logo-company.webp")}
                alt="Harfia Construction Machinery"
              />
              <p>
                PT. Harfia Construction Machinery
                <br />
                Merek Indonesia untuk mekanisasi pertanian dan perkebunan
                yang andal, ekonomis, dan didukung layanan.
              </p>
              <div className="footer-bbi" aria-label="Mendukung gerakan Bangga Buatan Indonesia">
                <img src="/assets/brand/bangga-buatan-indonesia.png" alt="Bangga Buatan Indonesia" width={1200} height={1226} loading="lazy" />
              </div>
              <div className="footer-social" aria-label="Media sosial Harfia">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Harfia Machinery"
                  title="Instagram @harfiamachinery"
                >
                  <Camera size={18} />
                </a>
                <a
                  href={youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Harfia Construction Machinery"
                  title="YouTube Harfia Construction Machinery"
                >
                  <Play size={19} />
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Komunitas Petani Harfia"
                  title="Facebook Komunitas Petani Harfia"
                >
                  <Users size={18} />
                </a>
              </div>
            </div>
            <div>
              <h4>Produk & Solusi</h4>
              <a href="/produk">Traktor</a>
              <a href="/produk">Combine Harvester</a>
              <a href="/produk">Implement</a>
              <a href="/#solusi">Solusi Lahan</a>
              <a href="/produk#katalog">Retail & INAPROC</a>
            </div>
            <div>
              <h4>Dukungan Harfia</h4>
              <a href="/suku-cadang">Suku Cadang</a>
              <a href="/servis">Layanan Servis</a>
              <a href="/servis#care-360">Harfia Care 360</a>
              <a href="/#jaringan">Jaringan {branches.length} Cabang</a>
              <a href="/#tentang">Tentang Harfia</a>
              <a href="/#visi-misi">Visi & Misi</a>
              <a href="/#csr">Harfia Sahabat Petani</a>
              <a href="/sustainability">Sustainability</a>
              <a href="/human-capital">Human Capital & Academy</a>
              <a href="/#berita">Berita Harfia</a>
              <a href="/#video">Video Harfia</a>
              <a
                href={youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube Harfia
              </a>
              <button onClick={() => openConsult("Kemitraan korporasi")}>
                Kemitraan Korporasi
              </button>
            </div>
            <div>
              <h4>Hubungi Kami</h4>
              <p>
                Komplek Pergudangan & Rukan ASM
                <br />
                Kawasan ADIS, Jl. Raya Serang KM 24
                <br />
                Balaraja, Tangerang, Banten 15610
              </p>
              <a href={hotlineHref}>Hotline: {hotlineLabel}</a>
              <a href={wa(initialMessage)} target="_blank" rel="noopener noreferrer">WhatsApp: {whatsappLabel}</a>
              <a href="mailto:sales@harfiamachinery.com">
                sales@harfiamachinery.com
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} PT. Harfia Construction Machinery.
              Hak cipta dilindungi.
            </span>
            <span>HARFIA · DRIVING THE FUTURE OF FARMING</span>
          </div>
        </div>
      </footer>
      <a
        className="floating-contact"
        href={wa(initialMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Hubungi Harfia di WhatsApp ${whatsappLabel}`}
      >
        <MessageCircle size={25} strokeWidth={1.6} />
      </a>
      <Dialog
        open={!!consult}
        onOpenChange={(v) => {
          if (!v) setConsult("");
        }}
      >
        <DialogContent className="consult-dialog">
          <DialogHeader>
            <DialogTitle>Mari temukan solusi Anda.</DialogTitle>
            <DialogDescription>
              {consult} · Diskusikan kebutuhan dengan tim Harfia.
            </DialogDescription>
          </DialogHeader>
          {consultReady ? (
            <Ready message={consultReady} onBack={() => setConsultReady("")} />
          ) : (
            <form onSubmit={consultSubmit}>
              <div className="form-grid">
                <Field
                  label="Nama lengkap"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Nama Anda"
                />
                <Field
                  label="WhatsApp"
                  name="phone"
                  required
                  type="tel"
                  pattern="[+]?[0-9]{8,15}"
                  placeholder="08xxxxxxxxxx"
                  autoComplete="tel"
                />
                <Field
                  label="Perusahaan / kelompok tani"
                  name="company"
                  className="span-2"
                  placeholder="Opsional"
                />
                <Field
                  label="Kota / kabupaten"
                  name="location"
                  required
                  className="span-2"
                  placeholder="Lokasi Anda"
                />
                <label className="field span-2">
                  Kebutuhan Anda *
                  <textarea
                    name="needs"
                    maxLength={1500}
                    required
                    placeholder="Komoditas, luas lahan, jumlah unit, atau kebutuhan Anda..."
                  />
                </label>
              </div>
              <p className="form-note">
                Detail akan disiapkan untuk Anda kirim melalui WhatsApp kepada
                tim Harfia.
              </p>
              <button className="btn" type="submit" style={{ width: "100%" }}>
                Tinjau Permintaan <ArrowRight size={17} />
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="cart-sheet">
          <SheetHeader>
            <SheetTitle>Keranjang Suku Cadang</SheetTitle>
            <SheetDescription>
              {count} item · Konfirmasi harga melalui tim Harfia
            </SheetDescription>
          </SheetHeader>
          {cartReady ? (
            <Ready
              message={cartReady}
              onBack={() => setCartReady("")}
              kind="pesanan"
            />
          ) : count === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={42} strokeWidth={1.2} />
              <h3>Keranjang Anda masih kosong.</h3>
              <p>Pilih suku cadang sesuai kebutuhan mesin Anda.</p>
              <a className="btn" href="/suku-cadang">
                Cari Suku Cadang <ArrowRight size={16} />
              </a>
            </div>
          ) : (
            <>
              <div>
                {parts
                  .filter((p) => cart[p.id])
                  .map((p) => (
                    <div className="cart-item" key={p.id}>
                      <img src={asset(p.image)} alt={p.name} />
                      <div className="cart-item-info">
                        <h3>{p.name}</h3>
                        <p>Harga dikonfirmasi tim Harfia</p>
                        <div className="qty">
                          <button
                            aria-label={`Kurangi ${p.name}`}
                            onClick={() => changeQty(p.id, -1)}
                          >
                            <Minus size={13} />
                          </button>
                          <span>{cart[p.id]}</span>
                          <button
                            disabled={cart[p.id] >= 99}
                            aria-label={`Tambah jumlah ${p.name}`}
                            onClick={() => changeQty(p.id, 1)}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="remove-item"
                        aria-label={`Hapus ${p.name}`}
                        onClick={() =>
                          setCart((c) => {
                            const n = { ...c };
                            delete n[p.id];
                            return n;
                          })
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
              </div>
              <form onSubmit={cartSubmit} className="cart-fields">
                <Field
                  label="Nama lengkap"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Nama penerima"
                />
                <Field
                  label="Nomor WhatsApp"
                  name="phone"
                  type="tel"
                  required
                  pattern="[+]?[0-9]{8,15}"
                  placeholder="08xxxxxxxxxx"
                  autoComplete="tel"
                />
                <Field
                  label="Model / nomor seri mesin"
                  name="machine"
                  required
                  placeholder="Untuk verifikasi kecocokan part"
                />
                <label className="field">
                  Alamat pengiriman *
                  <textarea
                    name="address"
                    required
                    maxLength={600}
                    placeholder="Alamat lengkap, kota, dan kode pos"
                  />
                </label>
                <Field label="Catatan" name="notes" placeholder="Opsional" />
                <label className="consent">
                  <Checkbox
                    checked={cartConsent}
                    onCheckedChange={(v) => setCartConsent(v === true)}
                    aria-label="Persetujuan penggunaan data pesanan"
                  />
                  <span>
                    Saya bersedia detail ini digunakan tim Harfia untuk
                    memproses permintaan pesanan.
                  </span>
                </label>
                {cartError && (
                  <p className="error" role="alert">
                    {cartError}
                  </p>
                )}
                <div className="cart-bottom">
                  <p>
                    Harga, stok, kecocokan part, dan ongkos kirim dikonfirmasi
                    sebelum pembayaran. Belum ada tagihan pada tahap ini.
                  </p>
                  <button className="btn" type="submit">
                    Tinjau Pesanan <ArrowRight size={17} />
                  </button>
                </div>
              </form>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
