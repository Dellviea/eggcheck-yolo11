import type { Metadata } from "next";
import Nav from "../nav";

export const metadata: Metadata = { title: "Tentang | EggCheck" };

const LANGKAH = [
  { judul: "Foto tray", isi: "Foto satu tray dari atas, atau pilih foto dari galeri." },
  { judul: "Deteksi", isi: "Telur ditandai otomatis di browser. Foto tidak dikirim ke server." },
  { judul: "Lihat hasil", isi: "Jumlah telur dan persentase yang layak langsung tampil. Posisi telur bermasalah (baris dan kolom) bisa diunduh sebagai data JSON atau CSV." },
];

const KELAS = [
  { nama: "Normal", foto: "normal", warna: "#5E9E57", isi: "Cangkang utuh dan bersih. Dihitung layak." },
  { nama: "Retak", foto: "retak", warna: "#E0676A", isi: "Cangkang retak atau pecah." },
  { nama: "Kotor", foto: "kotor", warna: "#E3A33B", isi: "Ada noda atau kotoran di cangkang." },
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
                <div className="flex-1">
                  <p className="font-medium">{k.nama}</p>
                  <p className="text-teks2">{k.isi}</p>
                </div>
                {k.foto && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/contoh/${k.foto}.jpg`} alt={`Contoh telur ${k.nama}`} className="size-16 rounded-lg object-cover" />
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Untuk siapa</h2>
        <p className="max-w-prose">
          Distributor telur yang mengecek banyak tray. Hasilnya bisa diunduh sebagai data posisi telur (mana yang bermasalah, mana yang aman),
          untuk diteruskan ke langkah sortir berikutnya.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Seberapa akurat</h2>
        <p className="mt-3 max-w-prose">
          Foto uji kebanyakan berisi satu telur. Di foto tray, telur berlubang masih bisa terbaca kotor, jadi cek ulang telur yang ditandai.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Sumber data dan model</h2>
        <p className="max-w-prose">
          Memakai 7.847 foto dari dua dataset publik (7.078 untuk training):{" "}
          <a className="underline" href="https://universe.roboflow.com/new-workspace-ltyar/egg-egg-1hseh">egg-egg v34</a> dan{" "}
          <a className="underline" href="https://universe.roboflow.com/egg-rrh5x/egg-4cbmo">Egg v3</a> dari Roboflow Universe (CC BY 4.0). Model
          YOLO11 dari Ultralytics (AGPL-3.0).
        </p>
      </section>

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
