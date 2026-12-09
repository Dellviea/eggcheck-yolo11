import type { Metadata } from "next";
import Nav from "../nav";

export const metadata: Metadata = { title: "Dataset | EggCheck" };

const kartu = { border: "1px solid #E2E8F0" };
const garis = { borderTop: "1px solid #E2E8F0" };
const angka = (x: number) => x.toLocaleString("id-ID");

const SUMBER = [
  {
    nama: "egg-egg v34",
    href: "https://universe.roboflow.com/new-workspace-ltyar/egg-egg-1hseh",
    gambar: 4498,
    peran: "Data utama",
  },
  {
    nama: "Egg v3",
    href: "https://universe.roboflow.com/egg-rrh5x/egg-4cbmo",
    gambar: 3838,
    peran: "Pelengkap",
  },
];

const PEMETAAN = [
  { dataset: "egg-egg v34", isi: ["good → normal", "demage → retak", "dirty → kotor"] },
  {
    dataset: "Egg v3",
    isi: ["normaleggs → normal", "crackeggs → retak", "dirtyeggs → kotor"],
  },
];

const HASIL = [
  { split: "Train", gambar: 7078, normal: 10869, retak: 10178, kotor: 9200 },
  { split: "Valid", gambar: 455, normal: 568, retak: 483, kotor: 438 },
  { split: "Test", gambar: 314, normal: 310, retak: 400, kotor: 322 },
];

const jumlah = (k: "gambar" | "normal" | "retak" | "kotor") => HASIL.reduce((a, h) => a + h[k], 0);

export default function Dataset() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4 md:py-6">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Dari mana datanya dan bagaimana dibersihkan</p>
        </div>
        <Nav />
      </header>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Sumber dan lisensi</h2>
        <div className="overflow-x-auto rounded-lg bg-white" style={kartu}>
          <table className="w-full text-left text-sm">
            <thead className="kepala-tabel">
              <tr>
                <th className="px-4 py-3 font-medium">Dataset</th>
                <th className="px-4 py-3 text-center font-medium">Gambar</th>
                <th className="px-4 py-3 text-center font-medium">Lisensi</th>
                <th className="px-4 py-3 font-medium">Peran</th>
              </tr>
            </thead>
            <tbody>
              {SUMBER.map((s) => (
                <tr key={s.nama} style={garis}>
                  <td className="px-4 py-3 font-medium">
                    <a href={s.href} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      {s.nama}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">{angka(s.gambar)}</td>
                  <td className="px-4 py-3 text-center">CC BY 4.0</td>
                  <td className="px-4 py-3">{s.peran}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-teks2">
          Kedua dataset dari Roboflow Universe, dan bagian train-nya sudah mengandung salinan augmentasi (3 kali).
          Model dasarnya YOLO11 dari Ultralytics (lisensi AGPL-3.0).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Pemetaan kelas</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {PEMETAAN.map((p) => (
            <div key={p.dataset}>
              <p className="font-medium">{p.dataset}</p>
              <ul className="mt-2 space-y-1 text-teks">
                {p.isi.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-teks2">
          Kelas CalciumCoatedeggs, Discoloredeggs, dan SoftshellEgg dari Egg v3 tidak dipakai dan dibuang.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Pembersihan</h2>
        <ul className="max-w-prose list-disc space-y-2 pl-5 text-base text-teks">
          <li>Data awal 8.336 gambar (4.498 dari egg-egg dan 3.838 dari Egg).</li>
          <li>477 gambar dibuang karena tidak punya kelas yang dipakai.</li>
          <li>12 foto dobel antar dataset dibuang (dicek dengan perceptual hash).</li>
          <li>
            Pembagian train, valid, dan test dari Roboflow dipertahankan, tidak dibagi ulang. Train sudah berisi
            salinan augmentasi, jadi kalau dibagi ulang, foto yang sama bisa ikut ke valid atau test.
          </li>
        </ul>

        <p className="mb-2 mt-5 text-sm font-medium">Hasil setelah dibersihkan</p>
        <div className="overflow-x-auto rounded-lg bg-white" style={kartu}>
          <table className="w-full text-left text-sm">
            <thead className="kepala-tabel">
              <tr>
                <th className="px-4 py-3 font-medium">Bagian</th>
                <th className="px-4 py-3 text-center font-medium">Gambar</th>
                <th className="px-4 py-3 text-center font-medium">Normal</th>
                <th className="px-4 py-3 text-center font-medium">Retak</th>
                <th className="px-4 py-3 text-center font-medium">Kotor</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {HASIL.map((h) => (
                <tr key={h.split} style={garis}>
                  <td className="px-4 py-3 font-medium">{h.split}</td>
                  <td className="px-4 py-3 text-center">{angka(h.gambar)}</td>
                  <td className="px-4 py-3 text-center">{angka(h.normal)}</td>
                  <td className="px-4 py-3 text-center">{angka(h.retak)}</td>
                  <td className="px-4 py-3 text-center">{angka(h.kotor)}</td>
                </tr>
              ))}
              <tr style={garis} className="font-medium">
                <td className="px-4 py-3">Total</td>
                <td className="px-4 py-3 text-center">{angka(jumlah("gambar"))}</td>
                <td className="px-4 py-3 text-center">{angka(jumlah("normal"))}</td>
                <td className="px-4 py-3 text-center">{angka(jumlah("retak"))}</td>
                <td className="px-4 py-3 text-center">{angka(jumlah("kotor"))}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-teks2">Angka kelas adalah jumlah objek (telur) yang dilabeli.</p>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Temuan pada label</h2>
        <ul className="max-w-prose list-disc space-y-2 pl-5 text-base text-teks">
          <li>Kelas retak bercampur dengan cangkang pecah, terutama di foto egg6_damaged. Karena itu, di model ini retak berarti rusak (retak atau pecah).</li>
          <li>Ada beberapa label kotor yang keliru, misalnya egg6_dirty-33.</li>
          <li>
            Percobaan perbaikan: 1.443 foto egg6_damaged dibuang dari data train dan valid, lalu model dilatih ulang. Di
            test yang sama (masih berisi foto itu), mAP50 turun dari 97,3% ke 91,9% dan recall retak dari 92,0% ke
            79,8%. Karena itu web tetap memakai model awal.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Foto sendiri</h2>
        <p className="max-w-prose text-sm text-teks">
          Tim juga mengumpulkan foto tray sendiri dengan kamera HP, dengan variasi cahaya, sudut, jenis tray, dan warna
          telur. Foto ini dipakai sebagai data test dan aturan pelabelannya akan ditulis di sini. Bagian ini masih
          dikerjakan.
        </p>
      </section>
    </main>
  );
}
