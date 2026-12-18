// Public contact fields only, from the owner's 8. LIST CABANG HARFIA.xlsx.
// Source numbering is retained. Map positions represent areas, not surveyed premises.
type BranchRecord = {
  name: string;
  region: string;
  address: string;
  phone?: string;
  phoneHref?: string;
  latitude: number;
  longitude: number;
  labelX: number;
  labelY: number;
};

const records: BranchRecord[] = [
  { name: "Sidrap", region: "Sulawesi Selatan", address: "Jl. Jend. Sudirman, Poros Pare-Pare–Sidrap, Sulawesi Selatan 90611", latitude: -3.93, longitude: 119.8, labelX: 50.5, labelY: 48 },
  { name: "Bone", region: "Sulawesi Selatan", address: "Jl. Corawalie, Watampone, Kec. Barebbo, Kab. Bone", latitude: -4.54, longitude: 120.33, labelX: 61, labelY: 56 },
  { name: "Makassar — Ratulangi", region: "Sulawesi Selatan", address: "Jl. Dr. Ratulangi No. 124, Kel. Mario, Kec. Mariso, Kota Makassar 90125", phone: "0853-9914-6987", phoneHref: "tel:+6285399146987", latitude: -5.16, longitude: 119.42, labelX: 50, labelY: 64 },
  { name: "Makassar — Bandang", region: "Sulawesi Selatan", address: "Jl. Bandang No. 229–231, Parang Layang, Kota Makassar", latitude: -5.13, longitude: 119.42, labelX: 54, labelY: 77 },
  { name: "Gowa — Limbung", region: "Sulawesi Selatan", address: "Jl. Sungguminasa–Takalar, Limbung, Kec. Bajeng, Kab. Gowa, Sulawesi Selatan 92152", latitude: -5.29, longitude: 119.44, labelX: 61, labelY: 72 },
  { name: "Palembang — Banyuasin", region: "Sumatera Selatan", address: "Jl. Tanjung Api-Api, Tanah Mas, Kec. Talang Kelapa, Kab. Banyuasin, Sumatera Selatan 30961", latitude: -2.93, longitude: 104.67, labelX: 18, labelY: 47 },
  { name: "Ogan Komering Ilir (OKI)", region: "Sumatera Selatan", address: "Jl. Poros Palembang–Lampung Lintas Timur, Cekilah Paku, Kayu Agung, Ogan Komering Ilir", latitude: -3.39, longitude: 104.83, labelX: 26, labelY: 51 },
  { name: "Aceh — Pidie Jaya", region: "Aceh", address: "Jl. Poros Medan–Banda Aceh, Gampong Ulee Gke, Kec. Bandar Dua, Kab. Pidie Jaya, Aceh", latitude: 5.2, longitude: 96.32, labelX: 5.5, labelY: 12 },
  { name: "Deli Serdang", region: "Sumatera Utara", address: "Jl. Poros Tanjung Morowa–Lubuk Pakam, Desa Tanjung Baru, Kec. Tanjung Morowa, Kab. Deli Serdang, Sumatera Utara", latitude: 3.52, longitude: 98.79, labelX: 11, labelY: 26 },
  { name: "Lampung — Natar", region: "Lampung", address: "Jl. Lintas Sumatera KM 25, Desa Candimas, Kec. Natar, Kab. Lampung Selatan", latitude: -5.26, longitude: 105.18, labelX: 20, labelY: 69 },
  { name: "Tulang Bawang — Unit 2", region: "Lampung", address: "Jl. Poros Lintas Timur Unit II (samping Bank EKA), Desa Dwi Warga Tunggal Jaya, Kec. Banjar Jaya, Kab. Tulang Bawang", latitude: -4.29, longitude: 105.22, labelX: 29, labelY: 62 },
  { name: "Palangka Raya", region: "Kalimantan Tengah", address: "Jl. RTA Milono, Menteng, Kec. Jekan Raya, Kota Palangkaraya, Kalimantan Tengah", latitude: -2.21, longitude: 113.92, labelX: 41.3, labelY: 48.5 },
  { name: "Merauke", region: "Papua Selatan", address: "Jl. Yasa Mulya, Tanah Miring SP II, Kab. Merauke, Papua Selatan", latitude: -8.32, longitude: 140.5, labelX: 94, labelY: 79 },
  { name: "Jawa Timur — Jombang", region: "Jawa Timur", address: "Jl. Raya Jombang–Ngoro, RT 04/RW 02, Kec. Diwek, Kab. Jombang, Jawa Timur", latitude: -7.6, longitude: 112.24, labelX: 40, labelY: 89 },
  { name: "Jawa Tengah — Klaten", region: "Jawa Tengah", address: "Jl. Poros Solo–Jogja (samping Hotel Gardema), Kel. Prawatan, Kec. Jogonalan, Kab. Klaten, Jawa Tengah", latitude: -7.72, longitude: 110.55, labelX: 33, labelY: 91 },
  { name: "Banten — Tangerang", region: "Banten", address: "Pergudangan Rukan ASM, Jl. Raya Serang, Tangerang, Banten 15610", latitude: -6.2, longitude: 106.46, labelX: 27, labelY: 79 },
  { name: "NTT — Kupang Timur", region: "Nusa Tenggara Timur", address: "Jl. Oesao–Bokong, Jalan Timor Raya KM 36, Kel. Naibonat, Kec. Kupang Timur, Kab. Kupang", latitude: -10.09, longitude: 123.86, labelX: 67, labelY: 87 },
];

// Equirectangular bounds of the existing Wikimedia Indonesia map.
export const branches = records.map((branch, index) => ({
  ...branch,
  number: index + 1,
  x: ((branch.longitude - 94.5) / 47) * 100,
  y: ((6.5 - branch.latitude) / 18) * 100,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Harfia Construction Machinery ${branch.address}`)}`,
}));
export const branchProvinceCount = new Set(branches.map(branch => branch.region)).size;
