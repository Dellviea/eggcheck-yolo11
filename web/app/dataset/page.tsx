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
                <th className="px-2 py-3 sm:px-4 font-medium">Dataset</th>
                <th className="px-2 py-3 sm:px-4 text-center font-medium">Gambar</th>
                <th className="px-2 py-3 sm:px-4 text-center font-medium">Lisensi</th>
                <th className="px-2 py-3 sm:px-4 font-medium">Peran</th>
              </tr>
            </thead>
            <tbody>
              {SUMBER.map((s) => (
                <tr key={s.nama} style={garis}>
                  <td className="px-2 py-3 sm:px-4 font-medium">
                    <a href={s.href} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      {s.nama}
                    </a>
                  </td>
                  <td className="px-2 py-3 sm:px-4 text-center tabular-nums">{angka(s.gambar)}</td>
                  <td className="px-2 py-3 sm:px-4 text-center">CC BY 4.0</td>
                  <td className="px-2 py-3 sm:px-4">{s.peran}</td>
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

      <section>
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Data yang dipakai</h2>
        <ul className="max-w-prose list-disc space-y-2 pl-5 text-base text-teks">
          <li>Kelas dari dua dataset disamakan jadi normal, retak, dan kotor.</li>
          <li>Gambar tanpa kelas yang dipakai dan foto dobel antar dataset dibuang.</li>
          <li>
            Hasilnya {angka(jumlah("gambar"))} gambar: train {angka(HASIL[0].gambar)}, valid {angka(HASIL[1].gambar)}, test{" "}
            {angka(HASIL[2].gambar)}.
          </li>
        </ul>
      </section>
    </main>
  );
}
