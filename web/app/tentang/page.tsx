import type { Metadata } from "next";
import Nav from "../nav";

export const metadata: Metadata = { title: "Tentang | EggCheck" };

const LANGKAH = [
  { judul: "Foto tray", isi: "Foto satu tray dari atas, atau pilih foto dari galeri." },
  { judul: "Deteksi", isi: "Telur ditandai otomatis di browser. Foto tidak dikirim ke server." },
  { judul: "Lihat hasil", isi: "Jumlah telur dan persentase yang layak langsung tampil." },
];

const KELAS = [
  { nama: "Normal", warna: "#5E9E57", isi: "Cangkang utuh dan bersih. Dihitung layak." },
  { nama: "Retak", warna: "#E0676A", isi: "Cangkang retak atau pecah." },
  { nama: "Kotor", warna: "#E3A33B", isi: "Ada noda atau kotoran di cangkang." },
];

const TIPS = [
  "Foto dari atas, seluruh tray masuk bingkai.",
  "Cahaya merata, hindari bayangan dan pantulan.",
  "Tahan HP stabil, pakai alas polos.",
  "Tray padat bisa meleset. Cek lagi telur yang meragukan.",
];

export default function Tentang() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4 md:py-6">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Cara kerja dan tips foto</p>
        </div>
        <Nav />
      </header>

      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        <section>
          <h2 className="judul-bagian mb-3 text-lg font-semibold">Cara kerja</h2>
          <ol className="daftar-garis">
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
        </section>

        <section>
          <h2 className="judul-bagian mb-3 text-lg font-semibold">Tiga kelas</h2>
          <ul className="daftar-garis">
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
        </section>
      </div>

      <section className="mt-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Tips foto</h2>
        <ul className="list-disc space-y-2 pl-5 text-base text-teks">
          {TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
