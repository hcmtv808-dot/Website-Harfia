"use client";

import { ArrowRight, ArrowUpRight, ClipboardList, ShieldCheck, Tractor, Wrench } from "lucide-react";

const packages = [
  { name: "Harfia Connect", title: "Pendampingan & riwayat unit", icon: ClipboardList, copy: "Registrasi nomor seri, riwayat servis, pengingat perawatan, dan informasi operator agar kebutuhan serta hak layanan unit lebih mudah ditelusuri." },
  { name: "Harfia Service", title: "Perawatan terjadwal", icon: Wrench, copy: "Perawatan berdasarkan jam operasi dan kalender. Basic mencakup jasa terjadwal; Plus menambah oli, filter, dan bahan yang tercantum dalam penawaran." },
  { name: "Harfia Protect", title: "Perlindungan setelah garansi awal", icon: ShieldCheck, copy: "Pilihan garansi lanjutan berbayar untuk komponen tertentu pada unit yang memenuhi syarat. Kelayakan, komponen, masa berlaku, dan batas jam ditetapkan secara tertulis." },
  { name: "Harfia Fleet", title: "Layanan untuk beberapa unit", icon: Tractor, copy: "Rencana perawatan, laporan kondisi, dan kebutuhan suku cadang bagi perusahaan, UPJA, serta pengelola armada, disesuaikan dengan lokasi dan pola kerja." },
] as const;

export function HarfiaCareSummary() {
  return <div id="harfia-care" className="care-summary">
    <svg width="0" height="0" className="care-color-filter" aria-hidden="true" focusable="false">
      <defs><filter id="care-white-lettering" colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -4 4 0 1 0" result="whiteLetters" />
        <feComposite in="whiteLetters" in2="SourceGraphic" operator="atop" />
      </filter></defs>
    </svg>
    <a href="/servis#care-360" className="care-summary-brand" aria-label="Kenali program Harfia Care 360">
      <img src="/assets/brand/harfia-care-360.png" alt="Harfia Care 360" width={1942} height={809} loading="lazy" />
    </a>
    <div className="care-summary-copy">
      <h3>Dukungan sepanjang umur mesin.</h3>
      <p>Program yang sedang kami kembangkan untuk perawatan terencana, riwayat unit yang jelas, dan pilihan perlindungan lanjutan. Untuk petani, pelaku usaha, serta pengelola armada.</p>
      <a href="/servis#care-360" className="btn btn-white">Kenali Harfia Care 360 <ArrowRight size={17} /></a>
    </div>
  </div>;
}

export default function HarfiaCare({ onConsult }: { onConsult: (topic: string) => void }) {
  return <section id="care-360" className="section care-section" aria-labelledby="care-title">
    <div className="wrap">
      <div className="care-heading">
        <div><p className="eyebrow">Pendampingan pelanggan & layanan purnajual</p><h2 id="care-title" className="care-brand-title"><img src="/assets/brand/harfia-care-360.png" alt="Harfia Care 360" width={1942} height={809} loading="lazy" /></h2></div>
        <span className="care-stage">Program dalam pengembangan</span>
      </div>
      <div className="care-field-overview">
        <p className="care-intro">Kami merancang Harfia Care 360 untuk membantu mesin Anda tetap produktif sepanjang pemakaian—melalui perawatan terencana, penanganan keluhan, dan pilihan layanan setelah masa garansi awal.</p>
        <figure>
          <img src="/assets/field/bengkel-tani-transparent.png" alt="Visual konsep mobil Bengkel Tani bermerek Harfia tanpa latar belakang" width={1554} height={1012} loading="lazy" />
          <figcaption>Visual konsep Bengkel Tani. Cakupan dan jam layanan akan diumumkan setelah kesiapan wilayah dikonfirmasi.</figcaption>
        </figure>
      </div>

      <div className="care-benefits" aria-label="Manfaat yang dituju Harfia Care 360">
        <div><h3>Perawatan lebih terencana</h3><p>Jadwal mengikuti jenis mesin, jam operasi, dan kebutuhan musim kerja.</p></div>
        <div><h3>Biaya & cakupan lebih jelas</h3><p>Rincian pekerjaan dan estimasi biaya dijelaskan sebelum persetujuan pelanggan.</p></div>
        <div><h3>Penanganan dapat ditelusuri</h3><p>Keluhan, pembaruan status, dan hasil servis tercatat dalam riwayat unit.</p></div>
      </div>

      <div className="care-package-heading"><h3>Pilihan program yang disiapkan</h3><p>Pilih berdasarkan kebutuhan mesin dan operasional Anda.</p></div>
      <div className="care-packages">
        {packages.map(({ name, title, icon: Icon, copy }) => <article className="care-package" key={name}>
          <Icon size={27} strokeWidth={1.6} aria-hidden="true" />
          <div><p className="care-package-name">{name}</p><h4>{title}</h4><p>{copy}</p></div>
        </article>)}
      </div>
      <p className="care-package-note">Ketersediaan, harga, dan cakupan program akan dikonfirmasi menurut model, kondisi unit, lokasi, serta penawaran tertulis. Layanan mengikuti kesiapan masing-masing wilayah.</p>

      <div className="care-season">
        <h3>Siap menghadapi kebutuhan di lapangan</h3>
        <p>Pengembangan layanan juga mencakup pemeriksaan sebelum musim tanam dan panen, pelatihan operator, serta <strong>Harfia ReCare</strong> untuk inspeksi dan rencana perbaikan unit lama. <strong>Harfia Complete</strong> dirancang sebagai pilihan gabungan perawatan dan perlindungan lanjutan.</p>
      </div>

      <div className="care-faq">
        <h3>Pahami hak layanan Anda</h3>
        <dl>
          <div><dt>Servis gratis dan garansi berakhir bersamaan?</dt><dd>Belum tentu. Cakupan servis dan garansi berbeda. Hak yang berlaku mengikuti kontrak pembelian dan buku garansi unit Anda.</dd></div>
          <div><dt>Apa beda perawatan dan garansi lanjutan?</dt><dd>Perawatan menjaga kondisi mesin secara berkala. Garansi lanjutan melindungi komponen dan penyebab kerusakan tertentu; keausan normal serta bahan perawatan rutin tidak otomatis termasuk.</dd></div>
          <div><dt>Apa yang perlu disiapkan saat meminta bantuan?</dt><dd>Model dan nomor seri, lokasi mesin, jam operasi, serta gejala atau kebutuhan layanan. Tim akan mengonfirmasi langkah penanganan, biaya, dan jadwal.</dd></div>
        </dl>
      </div>

      <div className="care-actions">
        <button className="btn" onClick={() => onConsult("Konsultasi Harfia Care 360")}>Konsultasikan kebutuhan layanan <ArrowUpRight size={17} /></button>
        <a className="text-link" href="#ajukan-servis">Ajukan servis mesin <ArrowRight size={16} /></a>
      </div>
    </div>
  </section>;
}
