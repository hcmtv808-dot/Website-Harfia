"use client";

import { ArrowRight, ArrowUpRight, ChevronRight, GraduationCap, Leaf, ShieldCheck, Sprout, Users, Wrench, Factory } from "lucide-react";

type ProgramProps = { onConsult: (topic: string) => void };

function ProgramNavigation({ current }: { current: "sustainability" | "human-capital" }) {
  return <nav className="stakeholder-subnav" aria-label="Program Harfia">
    <a href="/sustainability" aria-current={current === "sustainability" ? "page" : undefined}>Sustainability</a>
    <a href="/human-capital" aria-current={current === "human-capital" ? "page" : undefined}>Human Capital & Academy</a>
    <a href="/#csr">Harfia Sahabat Petani <ArrowUpRight size={14} /></a>
  </nav>;
}

export function StakeholderSummary() {
  return <section className="section stakeholder-summary" id="program-harfia" aria-labelledby="stakeholder-summary-title">
    <div className="wrap">
      <p className="eyebrow">Arah pengembangan Harfia</p>
      <h2 id="stakeholder-summary-title">Menumbuhkan manfaat.<br />Mengembangkan kemampuan.</h2>
      <p className="stakeholder-summary-intro">Kenali arah keberlanjutan dan pengembangan insan Harfia untuk mendukung pelanggan, masyarakat, serta industri Indonesia.</p>
      <div className="stakeholder-summary-grid">
        <a href="/sustainability" className="stakeholder-summary-card">
          <Leaf size={30} strokeWidth={1.5} aria-hidden="true" />
          <span className="stakeholder-card-label">Sustainability</span>
          <h3>Mekanisasi yang menyejahterakan.</h3>
          <p>Lima fokus pengembangan: ekonomi petani, umur manfaat mesin, keterampilan, industri lokal, dan efisiensi sumber daya.</p>
          <span className="stakeholder-card-link">Kenali arah keberlanjutan <ArrowRight size={18} /></span>
        </a>
        <a href="/human-capital" className="stakeholder-summary-card">
          <GraduationCap size={31} strokeWidth={1.5} aria-hidden="true" />
          <span className="stakeholder-card-label">Human Capital</span>
          <h3>Keahlian yang tumbuh bersama Harfia.</h3>
          <p>Komitmen pengembangan karyawan, budaya kerja, dan rencana Harfia Academy yang dekat dengan kebutuhan pekerjaan.</p>
          <span className="stakeholder-card-link">Kenali Insan Harfia & Academy <ArrowRight size={18} /></span>
        </a>
      </div>
    </div>
  </section>;
}

const sustainabilityFocus = [
  { icon: Sprout, title: "Produktivitas dan ekonomi petani", copy: "Mengembangkan mekanisasi sesuai kebutuhan lahan, dengan perhatian pada biaya pekerjaan, ketepatan waktu, kehilangan hasil panen, dan akses petani kecil melalui mitra jasa mesin." },
  { icon: Wrench, title: "Mesin produktif sepanjang masa pemakaian", copy: "Mengembangkan kesiapan sebelum musim, perawatan, dukungan suku cadang, serta perbaikan unit yang layak agar manfaat mesin terus dirasakan pelanggan." },
  { icon: Users, title: "Keterampilan dan peluang penghasilan", copy: "Merancang pelatihan operator dan mekanik serta pembinaan usaha jasa, termasuk bagi masyarakat yang pekerjaannya berubah karena mekanisasi." },
  { icon: Factory, title: "Kemampuan industri Indonesia", copy: "Mendorong pengembangan komponen dan implement bersama pemasok lokal, dengan validasi teknis dan kendali mutu sebagai dasar pengembangannya." },
  { icon: Leaf, title: "Efisiensi sumber daya dan lingkungan", copy: "Memprioritaskan pengukuran bahan bakar, pengurangan pemborosan material produksi, serta pengelolaan oli bekas dan limbah proses secara bertanggung jawab." },
];

export function SustainabilityPage({ onConsult }: ProgramProps) {
  return <div className="stakeholder-page">
    <section className="stakeholder-hero sustainability-hero">
      <div className="wrap">
        <div className="breadcrumb"><a href="/">Beranda</a><ChevronRight size={13} /><span>Sustainability</span></div>
        <ProgramNavigation current="sustainability" />
        <div className="stakeholder-hero-grid">
          <div>
            <p className="eyebrow">Keberlanjutan Harfia</p>
            <h1>Mekanisasi yang<br /><em>menyejahterakan.</em></h1>
            <p className="stakeholder-lead">Petani sejahtera. Industri berdaya. Lingkungan terjaga.</p>
            <p>Kami mengarahkan keberlanjutan melalui mesin yang produktif sepanjang masa pemakaian, kemampuan masyarakat dan industri yang berkembang, serta penggunaan sumber daya yang bertanggung jawab.</p>
            <span className="program-status">Program dalam pengembangan</span>
          </div>
          <figure className="stakeholder-field-photo">
            <img src="/assets/field/panen-harfia.jpeg" alt="Combine harvester Harfia bekerja di lahan pertanian" width={1600} height={878} />
            <figcaption>Dokumentasi lapangan Harfia · kedekatan dengan pekerjaan petani.</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section stakeholder-focus" aria-labelledby="sustainability-focus-title">
      <div className="wrap stakeholder-split">
        <div className="stakeholder-section-intro">
          <p className="eyebrow">Lima fokus pengembangan</p>
          <h2 id="sustainability-focus-title">Manfaat yang dekat<br />dengan kebutuhan nyata.</h2>
          <p>Prioritas kami menghubungkan kebutuhan pelanggan dengan keberlanjutan usaha tani dan kemampuan Harfia untuk mendukungnya.</p>
          <div className="stakeholder-foundation"><ShieldCheck size={25} /><p>Keselamatan, mutu produk, integritas, dan pelaporan yang jujur menjadi dasar pelaksanaan.</p></div>
        </div>
        <div className="stakeholder-focus-list">
          {sustainabilityFocus.map(({ icon: Icon, title, copy }, i) => <article key={title}>
            <span className="stakeholder-focus-number">0{i + 1}</span>
            <div><h3><Icon size={22} aria-hidden="true" />{title}</h3><p>{copy}</p></div>
          </article>)}
        </div>
      </div>
    </section>
    <section className="section stakeholder-evidence" aria-labelledby="evidence-title">
      <div className="wrap">
        <p className="eyebrow">Arah pengukuran</p>
        <h2 id="evidence-title">Kemajuan yang dapat dibuktikan.</h2>
        <p className="stakeholder-measure-intro">Kami merencanakan pencatatan kondisi awal dan evaluasi pada pekerjaan yang sebanding. Ukuran yang disiapkan mencakup:</p>
        <div className="stakeholder-measures">
          <div><h3>Manfaat bagi petani</h3><p>Biaya layanan per hektare, ketepatan waktu pekerjaan, dan kesiapan mesin.</p></div>
          <div><h3>Kemampuan masyarakat</h3><p>Hasil uji praktik, penerapan keterampilan, serta perkembangan pekerjaan atau penghasilan.</p></div>
          <div><h3>Sumber daya & mutu</h3><p>Bahan bakar per hektare, energi dan sisa bahan produksi, mutu pemasok, serta bukti pengelolaan limbah.</p></div>
        </div>
        <p className="stakeholder-stage-note">Program dikembangkan bertahap sesuai kebutuhan lapangan dan kesiapan pelaksanaan. Target ditetapkan setelah kondisi awal tersedia; hasil dipublikasikan setelah bukti, periode, cakupan, dan metode pengukurannya jelas.</p>
      </div>
    </section>
    <section className="section stakeholder-connections" aria-labelledby="connections-title">
      <div className="wrap">
        <h2 id="connections-title">Terhubung dalam satu arah.</h2>
        <div className="stakeholder-connections-grid">
          <a href="/servis#care-360"><h3>Harfia Care 360 <ArrowUpRight size={19} /></h3><p>Rencana layanan komersial untuk perawatan dan produktivitas mesin.</p></a>
          <a href="/#csr"><h3>Harfia Sahabat Petani <ArrowUpRight size={19} /></h3><p>Jalur pemberdayaan dan bantuan sosial sesuai kebutuhan masyarakat.</p></a>
          <a href="/human-capital"><h3>Insan Harfia & Academy <ArrowUpRight size={19} /></h3><p>Pengembangan kemampuan orang yang mendukung mutu dan layanan.</p></a>
        </div>
        <p className="stakeholder-connection-note">Program sosial memiliki tujuan dan pencatatan tersendiri, terpisah dari kewajiban garansi serta layanan yang telah dibeli pelanggan.</p>
        <button className="btn" onClick={() => onConsult("Kolaborasi Sustainability Harfia")}>Diskusikan kolaborasi keberlanjutan <ArrowUpRight size={17} /></button>
      </div>
    </section>
  </div>;
}

const academyTracks = [
  ["Mekanik & layanan", "Diagnosis, perbaikan, pengujian, pemilihan suku cadang, dan komunikasi pelanggan."],
  ["Produksi, mutu & engineering", "Ketelitian perakitan, inspeksi, validasi komponen, dan perbaikan teknis yang dapat ditelusuri."],
  ["Kepemimpinan & fungsi pendukung", "Pengelolaan tim, kerja lintas fungsi, kualitas data, dan perbaikan proses."],
] as const;

export function HumanCapitalPage({ onConsult }: ProgramProps) {
  return <div className="stakeholder-page">
    <section className="stakeholder-hero people-hero">
      <div className="wrap">
        <div className="breadcrumb"><a href="/">Beranda</a><ChevronRight size={13} /><span>Human Capital</span></div>
        <ProgramNavigation current="human-capital" />
        <div className="stakeholder-hero-grid">
          <div>
            <p className="eyebrow">Insan Harfia</p>
            <h1>Keahlian yang tumbuh.<br /><em>Karya yang bermanfaat.</em></h1>
            <p className="stakeholder-lead">Di balik mesin yang andal, ada orang-orang yang terus belajar.</p>
            <p>Pengembangan karyawan Harfia diarahkan untuk menjaga mutu mesin, mendampingi pelanggan, dan memperkuat kemampuan industri mekanisasi pertanian serta perkebunan Indonesia.</p>
            <a className="btn btn-ghost-light" href="#harfia-academy">Kenali rencana Harfia Academy <ArrowRight size={17} /></a>
          </div>
          <div className="people-purpose-panel">
            <Users size={35} strokeWidth={1.4} aria-hidden="true" />
            <p className="stakeholder-card-label">Tumbuh bersama Harfia</p>
            <h2>Kompetensi.<br />Kontribusi.<br />Kesempatan berkembang.</h2>
            <p>Pengembangan karier diarahkan oleh kemampuan, hasil kerja, dan kebutuhan organisasi.</p>
            <a href="/#values-title">Amanah · Andal · Maju bersama · Bangga berkarya <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="people-commitment-title">
      <div className="wrap">
        <p className="eyebrow">Komitmen pengembangan insan Harfia</p>
        <h2 id="people-commitment-title">Bekerja dengan aman.<br />Belajar melalui pekerjaan.</h2>
        <div className="stakeholder-measures people-commitments">
          <div><ShieldCheck size={28} strokeWidth={1.5} /><h3>Keselamatan & rasa hormat</h3><p>Membangun lingkungan yang memperhatikan keselamatan, saling menghormati, dan memberi ruang bagi masukan karyawan.</p></div>
          <div><GraduationCap size={30} strokeWidth={1.5} /><h3>Keahlian & pendampingan</h3><p>Mengarahkan pembelajaran sesuai kebutuhan peran, melalui praktik, umpan balik, dan bimbingan tenaga berpengalaman.</p></div>
          <div><Users size={28} strokeWidth={1.5} /><h3>Karier & kepemimpinan</h3><p>Mengembangkan jalur keahlian dan kepemimpinan berdasarkan kompetensi serta kontribusi, dengan pemimpin yang membantu tim berkembang.</p></div>
        </div>
      </div>
    </section>
    <section className="section academy-section" id="harfia-academy" aria-labelledby="academy-title">
      <div className="wrap">
        <div className="academy-heading"><div><p className="eyebrow">Rencana pengembangan kompetensi</p><h2 id="academy-title">Harfia Academy</h2></div><span className="program-status">Dalam pengembangan</span></div>
        <p className="academy-intro">Harfia merencanakan Academy sebagai program pembelajaran internal berbasis pekerjaan. Fokus awalnya adalah kemampuan yang berpengaruh langsung pada mutu produk, layanan pelanggan, dan kepemimpinan tim.</p>
        <figure className="stakeholder-field-photo academy-photo">
          <img src="/assets/people/harfia-belajar-bersama.jpeg" alt="Dua orang berseragam Harfia dan berhelm keselamatan meninjau buku bersama di depan deretan traktor oranye" width={2048} height={1152} loading="lazy" />
          <figcaption>Dokumentasi Harfia · meninjau materi bersama.</figcaption>
        </figure>
        <div className="academy-tracks">
          {academyTracks.map(([title, copy], i) => <article key={title}><span>0{i + 1} / JALUR PEMBELAJARAN</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="academy-method"><h3>Pendekatan belajar yang direncanakan</h3><ol><li>Materi dan demonstrasi</li><li>Praktik dengan pendampingan</li><li>Evaluasi kemampuan dan penerapan</li></ol></div>
        <p className="stakeholder-stage-note">Kemajuan belajar akan dinilai melalui kemampuan menjalankan pekerjaan dan hasil penerapannya. Cakupan, jadwal, serta perluasan program mengikuti kebutuhan kompetensi dan kesiapan pelaksanaan.</p>
      </div>
    </section>
    <section className="section stakeholder-talent" aria-labelledby="talent-title">
      <div className="wrap stakeholder-split">
        <div><p className="eyebrow">Kemitraan pengembangan talenta</p><h2 id="talent-title">Membangun kemampuan<br />bersama dunia pendidikan.</h2></div>
        <div>
          <p>Rencana kerja sama dengan SMK, politeknik, dan mitra teknologi diarahkan pada kebutuhan kompetensi nyata. Bentuk pembelajaran dan kesempatan praktik akan disesuaikan dengan kesiapan mentor, fasilitas, serta kapasitas tim.</p>
          <p>Bidang pengembangan mencakup engineering, produksi, pengendalian mutu, layanan teknis, suku cadang, komersial, dan fungsi pendukung perusahaan.</p>
          <button className="btn" onClick={() => onConsult("Kemitraan Human Capital dan Harfia Academy")}>Diskusikan kemitraan pendidikan <ArrowUpRight size={17} /></button>
          <a className="text-link" href="/sustainability">Hubungan dengan keberlanjutan Harfia <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  </div>;
}
