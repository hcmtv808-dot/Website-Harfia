export type ProductCategory = "wheel-tractor" | "crawler" | "combine" | "implement";
export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  type: string;
  image?: string;
  gallery: { src: string; label: string }[];
  meta: string[];
  description: string;
  isNew?: boolean;
  certificationNote?: string;
  specs: { label: string; value: string; assumed?: boolean }[];
  inaprocUrl: string;
  inaprocKind: "product" | "store";
  inaprocNote?: string;
};

export const inaprocStore = "https://katalog.inaproc.id/harfia-construction-machinery";
const photo = (file: string, label: string) => ({ src: `/assets/products/${file}.png`, label });
const tractorAssumptions = [
  { label: "Penggerak", value: "4WD", assumed: true },
  { label: "Transmisi", value: "Manual — rasio gigi menunggu konfirmasi", assumed: true },
  { label: "Pendinginan mesin", value: "Cairan / water-cooled", assumed: true },
  { label: "PTO", value: "540 rpm", assumed: true },
  { label: "Sambungan implement", value: "Three-point hitch", assumed: true },
];

export const products: Product[] = [
  {
    id: "x50", name: "X50", category: "wheel-tractor", type: "Traktor roda empat",
    image: "/assets/products/x50-card-gloss-alpha.webp",
    gallery: [
      { src: "/assets/products/x50-right-gloss-alpha.webp", label: "Kanan" },
      { src: "/assets/products/x50-original-front-alpha.webp", label: "Depan" },
      { src: "/assets/products/x50-original-left-alpha.webp", label: "Kiri" },
      { src: "/assets/products/x50-original-rear-alpha.webp", label: "Belakang" },
    ],
    meta: ["50 HP", "Xinchai", "Putih"],
    description: "Traktor X50 bermesin Xinchai 50 HP dengan tampilan putih. Pilihan untuk kebutuhan pengolahan lahan dengan implement yang disesuaikan oleh tim Harfia.",
    certificationNote: "X50 menjadi prioritas awal rencana sertifikasi SNI Harfia. Sertifikat belum dinyatakan terbit; konfirmasikan status terbaru dengan tim kami.",
    specs: [
      { label: "Daya mesin", value: "50 HP" },
      { label: "Merek mesin", value: "Xinchai" },
      { label: "Warna unit", value: "Putih" },
      ...tractorAssumptions,
    ],
    inaprocUrl: `${inaprocStore}/harfia-x50`, inaprocKind: "product",
  },
  {
    id: "x50-pro", name: "X50 Pro", category: "wheel-tractor", type: "Traktor roda empat",
    image: "/assets/products/x50-pro-right.png",
    gallery: [photo("x50-pro-right", "Kanan"), photo("x50-pro-front", "Depan"), photo("x50-pro-rear", "Belakang")],
    meta: ["50 HP", "Yanmar", "Hitam"],
    description: "Traktor X50 Pro bermesin Yanmar 50 HP dengan tampilan hitam. Konsultasikan konfigurasi dan pilihan implement untuk kebutuhan pertanian Anda.",
    specs: [
      { label: "Daya mesin", value: "50 HP" },
      { label: "Merek mesin", value: "Yanmar" },
      { label: "Warna unit", value: "Hitam" },
      ...tractorAssumptions,
    ],
    inaprocUrl: `${inaprocStore}/harfia-x50-pro`, inaprocKind: "product",
    inaprocNote: "Katalog INAPROC mencantumkan daya 49,3 HP. Cocokkan spesifikasi dan paket pada penawaran final.",
  },
  {
    id: "hrc105", name: "HRC 105", category: "combine", type: "Combine harvester",
    image: "/assets/products/hrc-105-vivid-card.webp",
    gallery: [
      { src: "/assets/products/hrc-105-vivid-left.webp", label: "Kiri" },
      { src: "/assets/products/hrc-105-vivid-right.webp", label: "Kanan" },
      { src: "/assets/products/hrc-105-vivid-rear.webp", label: "Belakang" },
    ],
    meta: ["105 HP", "Mesin panen"], isNew: true,
    description: "Produk baru Harfia untuk kebutuhan panen padi, dengan tenaga 105 HP. Unit combine harvester menggabungkan pekerjaan panen dalam satu mesin.",
    specs: [
      { label: "Daya mesin", value: "105 HP" },
      { label: "Kategori", value: "Combine harvester" },
      { label: "Roda", value: "Track karet" },
      { label: "Mesin", value: "Diesel dengan pendingin cairan; merek belum dikonfirmasi", assumed: true },
      { label: "Transmisi", value: "Hidrostatik (HST)", assumed: true },
      { label: "Lebar potong", value: "Sekitar 2,2 meter", assumed: true },
      { label: "Fungsi panen", value: "Memotong, merontokkan, dan membersihkan padi", assumed: true },
    ],
    inaprocUrl: `${inaprocStore}/harfia-hrc-105`, inaprocKind: "product",
    inaprocNote: "Halaman INAPROC memakai nama HRC-105. Konfirmasikan varian produk baru dan kelengkapan unit sebelum pengadaan.",
  },
  {
    id: "xct105", name: "XCT 105", category: "crawler", type: "Traktor crawler",
    image: "/assets/products/xct-105-left.png",
    gallery: [photo("xct-105-left", "Kiri"), photo("xct-105-front", "Depan")],
    meta: ["105 HP", "Roda rantai"],
    description: "Traktor crawler Harfia bertenaga 105 HP untuk pengolahan lahan. Pilihan rotavator dan konfigurasi unit dikonfirmasi sesuai pekerjaan Anda.",
    specs: [
      { label: "Daya mesin", value: "105 HP" },
      { label: "Kategori", value: "Traktor crawler" },
      { label: "Roda", value: "Track karet" },
      { label: "Mesin", value: "Diesel dengan pendingin cairan; merek belum dikonfirmasi", assumed: true },
      { label: "Transmisi", value: "Hidrostatik (HST)", assumed: true },
      { label: "Lebar kerja rotavator", value: "Sekitar 2,4 meter", assumed: true },
    ],
    inaprocUrl: inaprocStore, inaprocKind: "store",
    inaprocNote: "Listing khusus XCT 105 belum ditemukan. Tautan membuka toko Harfia; konfirmasikan ketersediaan model ini dengan tim kami.",
  },
  {
    id: "rtr240", name: "Rotavator RTR-240", category: "implement", type: "Implement pengolah tanah",
    image: "/assets/products/rtr-240-cutout.webp", gallery: [{ src: "/assets/products/rtr-240-cutout.webp", label: "Unit" }],
    meta: ["Rotavator", "Olah tanah"],
    description: "Implement rotavator untuk pekerjaan pengolahan tanah. Tim teknis Harfia akan memeriksa kecocokan model traktor, sambungan, dan konfigurasi sebelum pemesanan.",
    specs: [
      { label: "Jenis", value: "Rotavator" },
      { label: "Model", value: "RTR-240" },
      { label: "Lebar kerja", value: "Sekitar 2,4 meter", assumed: true },
      { label: "Kompatibilitas", value: "Dikonfirmasi oleh tim teknis untuk setiap unit" },
    ],
    inaprocUrl: inaprocStore, inaprocKind: "store",
    inaprocNote: "Buka toko Harfia untuk memeriksa paket implement yang tersedia di INAPROC.",
  },
  {
    id: "idp322", name: "Disc Plough IDP-322", category: "implement", type: "Implement bajak piringan",
    image: "/assets/products/idp-322-cutout.webp", gallery: [{ src: "/assets/products/idp-322-cutout.webp", label: "Unit" }],
    meta: ["Bajak piringan", "Olah tanah"],
    description: "Bajak piringan untuk pengolahan tanah dengan traktor roda empat. Kebutuhan daya, sambungan, dan kesesuaian lahan diperiksa bersama tim Harfia.",
    specs: [
      { label: "Jenis", value: "Bajak piringan" },
      { label: "Model", value: "IDP-322" },
      { label: "Jumlah piringan", value: "3 piringan", assumed: true },
      { label: "Kompatibilitas", value: "Dikonfirmasi oleh tim teknis untuk setiap unit" },
    ],
    inaprocUrl: inaprocStore, inaprocKind: "store",
    inaprocNote: "Buka toko Harfia untuk memeriksa paket implement yang tersedia di INAPROC.",
  },
];
