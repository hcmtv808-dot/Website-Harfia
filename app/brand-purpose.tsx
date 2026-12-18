"use client";

import { ArrowUpRight, GraduationCap, Tractor, Wheat, Wrench } from "lucide-react";

const missions = [
  ["Solusi sesuai lahan", "Mengembangkan mesin dan implement sesuai pekerjaan serta kondisi lahan pelanggan, dengan perhatian pada keandalan, kemudahan perawatan, dan biaya pemakaian."],
  ["Mutu yang terus ditingkatkan", "Memperkuat rekayasa, pengujian, kemampuan manufaktur, dan pemasok untuk menjaga mutu serta meningkatkan efisiensi."],
  ["Dukungan sepanjang pemakaian", "Menjaga produktivitas alat melalui suku cadang, layanan, pelatihan operator, dan tindak lanjut kendala di lapangan."],
  ["Tumbuh bersama", "Mengembangkan tenaga ahli dan pekerjaan yang aman, meningkatkan kesejahteraan melalui usaha yang sehat, serta membangun kemitraan yang bertanggung jawab."],
] as const;

const values = [
  ["Amanah", "Jujur dalam informasi, realistis dalam janji, tuntas dalam tanggung jawab."],
  ["Andal", "Mutu yang konsisten dan layanan yang membantu menyelesaikan masalah."],
  ["Maju bersama", "Berbagi pengetahuan, mengembangkan orang, dan terus memperbaiki pekerjaan."],
  ["Bangga berkarya", "Berkontribusi melalui kemampuan Indonesia dan hasil yang bermanfaat bagi pelanggan."],
] as const;

const programs = [
  { title: "Klinik Mesin Tani", icon: Wrench, copy: "Pemeriksaan mesin, perbaikan terpilih, dan edukasi perawatan untuk membantu kesiapan alat kelompok tani." },
  { title: "Sekolah Operator dan Mekanik Desa", icon: GraduationCap, copy: "Pelatihan pengoperasian yang aman dan perawatan dasar, disertai pendampingan keterampilan untuk membuka peluang kerja di desa." },
  { title: "Bantuan Jasa Olah Tanah dan Panen", icon: Tractor, copy: "Dukungan biaya jasa mesin bagi petani kecil melalui pengelola setempat, sesuai kebutuhan dan musim tanam atau panen." },
  { title: "Beras Berkah Harfia", icon: Wheat, copy: "Pembelian beras petani binaan dengan harga yang disepakati secara wajar untuk disalurkan kepada keluarga membutuhkan dan pesantren." },
];

export default function BrandPurpose({ onConsult }: { onConsult: (topic: string) => void }) {
  return <>
    <section id="tentang" className="section about brand-purpose" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-inner">
          <div className="about-photo about-field-photo">
            <img src="/assets/field/bersama-petani.jpeg" alt="Kebersamaan keluarga petani di sekitar traktor Harfia" width={1600} height={911} loading="lazy" />
            <div className="photo-caption"><span>TUMBUH BERSAMA PETANI</span><span>HARFIA INDONESIA</span></div>
          </div>
          <div>
            <p className="eyebrow">Tentang Harfia</p>
            <h2 id="about-title">Mekanisasi andal.<br />Indonesia makin produktif.</h2>
            <p>PT. Harfia Construction Machinery berfokus pada mekanisasi pertanian dan perkebunan. Melalui mesin, implement, suku cadang, dan layanan, kami mendampingi kebutuhan petani, pelaku usaha, korporasi, serta pemerintah.</p>
            <p>Tujuan kami adalah meningkatkan produktivitas melalui mekanisasi yang andal dan ekonomis, mengembangkan kemampuan industri Indonesia, serta memberi manfaat bagi karyawan, masyarakat, agama, bangsa, dan negara.</p>
            <div className="purpose-links">
              <a className="text-link" href="#visi-misi">Visi & misi kami <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#csr">Harfia Sahabat Petani <ArrowUpRight size={16} /></a>
              <a className="text-link" href="/sustainability">Sustainability <ArrowUpRight size={16} /></a>
              <a className="text-link" href="/human-capital">Human Capital & Academy <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>

        <div id="visi-misi" className="purpose-direction">
          <div className="purpose-vision">
            <p className="eyebrow">Arah yang kami perjuangkan</p>
            <h3>Visi kami</h3>
            <p className="vision-statement">Menjadi pemimpin industri mekanisasi pertanian dan perkebunan Indonesia yang terpercaya, dengan kemampuan rekayasa dan layanan yang berdaya saing global.</p>
            <p className="vision-path">Memperkuat Indonesia sebagai pijakan, lalu bertumbuh menuju pasar global melalui mutu, kemampuan, dan kepercayaan pelanggan.</p>
          </div>
          <div className="purpose-missions">
            <h3>Misi kami</h3>
            <ol>
              {missions.map(([title, copy], i) => <li key={title}>
                <span className="mission-number" aria-hidden="true">0{i + 1}</span>
                <div><h4>{title}</h4><p>{copy}</p></div>
              </li>)}
            </ol>
          </div>
        </div>

        <div className="purpose-values" aria-labelledby="values-title">
          <h3 id="values-title">Nilai yang memandu langkah kami</h3>
          <div className="values-grid">
            {values.map(([title, copy]) => <div key={title}><h4>{title}</h4><p>{copy}</p></div>)}
          </div>
        </div>
      </div>
    </section>

    <section id="csr" className="section csr-section" aria-labelledby="csr-title">
      <div className="wrap">
        <div className="csr-heading">
          <div>
            <p className="eyebrow">Tanggung jawab sosial Harfia</p>
            <h2 id="csr-title">Harfia Sahabat Petani</h2>
          </div>
          <span className="csr-stage">Program dalam pengembangan</span>
        </div>
        <div className="csr-field-overview">
          <p className="csr-intro">Kami menyiapkan program pemberdayaan untuk membantu kesiapan mesin, memperluas keterampilan, dan mendukung kesejahteraan keluarga petani. Klinik Mesin Tani serta Sekolah Operator dan Mekanik Desa menjadi prioritas awal.</p>
          <figure>
            <img src="/assets/field/pendampingan-petani.jpeg" alt="Sosok mengenakan kaus Penyuluh Pertanian dengan armada traktor Harfia di belakangnya" width={1600} height={893} loading="lazy" />
            <figcaption>Dokumentasi lapangan Harfia sebagai visual pendukung semangat pendampingan petani.</figcaption>
          </figure>
        </div>
        <div className="csr-programs">
          {programs.map(({ title, icon: Icon, copy }) => <article className="csr-program" key={title}>
            <Icon size={29} strokeWidth={1.6} aria-hidden="true" />
            <div><h3>{title}</h3><p>{copy}</p></div>
          </article>)}
        </div>
        <div className="csr-partnership">
          <div>
            <h3>Kepedulian yang berangkat dari kebutuhan.</h3>
            <p>Penerima manfaat dipilih berdasarkan kebutuhan dan kesesuaian program tanpa membedakan agama. Lokasi, jadwal, serta cakupan bantuan akan ditetapkan setelah penilaian kebutuhan dan kesiapan pelaksanaan.</p>
          </div>
          <button className="btn btn-outline" onClick={() => onConsult("Kemitraan CSR Harfia Sahabat Petani")}>Diskusikan kolaborasi CSR <ArrowUpRight size={17} /></button>
        </div>
      </div>
    </section>
  </>;
}
