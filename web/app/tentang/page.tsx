import type { Metadata } from "next";
import Nav from "../nav";

export const metadata: Metadata = { title: "Tentang | EggCheck" };

const LANGKAH = [
  { judul: "Foto tray", isi: "Foto satu tray dari atas, atau pilih foto yang sudah ada di galeri." },
  { judul: "Deteksi", isi: "Telur ditandai dan dikelompokkan jadi normal, retak, atau kotor, langsung di browser." },
  { judul: "Lihat hasil", isi: "Jumlah telur, persentase yang layak, dan jumlah yang bermasalah langsung tampil." },
];

const KELAS = [
  { nama: "Normal", warna: "#5E9E57", isi: "Cangkang utuh dan bersih. Dihitung layak." },
  { nama: "Retak", warna: "#E0676A", isi: "Cangkang retak atau pecah. Dihitung bermasalah." },
  { nama: "Kotor", warna: "#E3A33B", isi: "Ada noda atau kotoran menempel di cangkang. Dihitung bermasalah." },
];

const TIPS = [
  "Foto dari atas dan pastikan seluruh tray masuk bingkai.",
  "Cari cahaya yang merata. Hindari bayangan tangan dan pantulan di cangkang.",
  "Tahan HP dengan stabil supaya foto tidak blur.",
  "Letakkan tray di alas polos yang warnanya beda dari telur.",
];

const BATASAN = [
  "Kalau telurnya sangat banyak dan rapat, hitungannya bisa meleset satu sampai beberapa butir.",
  "Retak yang sangat halus kadang terbaca normal atau kotor. Cek lagi telur yang meragukan.",
  "Hasilnya membantu menyortir, tapi tidak menggantikan pengecekan langsung.",
];

export default function Tentang() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4 md:py-6">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Cara kerja, tips foto, dan hal yang perlu diingat</p>
        </div>
        <Nav />
      </header>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Cara kerja</h2>
        <ol className="daftar-garis max-w-2xl">
          {LANGKAH.map((l, i) => (
            <li key={l.judul} className="flex gap-3 py-3">
              <span
                className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full text-sm font-medium"
                style={{ width: 24, height: 24, background: "#2563EB", color: "#FFFFFF" }}
              >
                {i + 1}
              </span>
              <div>
                <p className="font-medium">{l.judul}</p>
                <p className="text-teks2">{l.isi}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-teks2">
          Foto diproses di HP atau laptopmu dan tidak dikirim ke server.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Tiga kelas</h2>
        <ul className="daftar-garis max-w-2xl">
          {KELAS.map((k) => (
            <li key={k.nama} className="flex gap-3 py-3">
              <span className="mt-1.5 shrink-0 rounded-full" style={{ width: 12, height: 12, background: k.warna }} />
              <div>
                <p className="font-medium">{k.nama}</p>
                <p className="text-teks2">{k.isi}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-teks2">Layak adalah persentase telur normal dari seluruh telur di foto.</p>
      </section>

      <div className="grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="judul-bagian mb-3 text-lg font-semibold">Tips foto</h2>
          <ul className="list-disc space-y-2 pl-5 text-base text-teks">
            {TIPS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="judul-bagian mb-3 text-lg font-semibold">Yang perlu diingat</h2>
          <ul className="list-disc space-y-2 pl-5 text-base text-teks">
            {BATASAN.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
