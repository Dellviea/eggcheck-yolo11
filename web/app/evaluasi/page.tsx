import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../nav";
import { HITUNG, PER_KELAS, RINGKASAN, desimal, persen } from "./data";

export const metadata: Metadata = { title: "Evaluasi | EggCheck" };

const kartu = { border: "1px solid #E2E8F0" };

export default function Evaluasi() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4 md:py-6">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Seberapa akurat modelnya</p>
        </div>
        <Nav />
      </header>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Ringkasan</h2>
        <div className="deret-angka">
          {RINGKASAN.map((r) => (
            <div key={r.label}>
              <p className="text-sm text-teks2">{r.label}</p>
              <p className="angka mt-1 text-2xl font-semibold tabular-nums">{persen(r.nilai)}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-teks2">
          Diuji pada {HITUNG.foto} foto test dari dataset publik, tidak dipakai saat training.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Per kelas</h2>
        <div className="overflow-x-auto rounded-lg bg-white" style={kartu}>
          <table className="w-full text-left text-sm">
            <thead className="kepala-tabel">
              <tr>
                <th className="px-1.5 py-3 sm:px-4 text-xs font-medium sm:text-sm">Kelas</th>
                <th className="px-1.5 py-3 sm:px-4 text-center text-xs font-medium sm:text-sm">Precision</th>
                <th className="px-1.5 py-3 sm:px-4 text-center text-xs font-medium sm:text-sm">Recall</th>
                <th className="px-1.5 py-3 sm:px-4 text-center text-xs font-medium sm:text-sm">mAP50</th>
                <th className="px-1.5 py-3 sm:px-4 text-center text-xs font-medium whitespace-nowrap sm:text-sm">mAP50-95</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {PER_KELAS.map((k) => (
                <tr key={k.kelas} style={{ borderTop: "1px solid #E2E8F0" }}>
                  <td className="px-1.5 py-3 sm:px-4">
                    <span className="flex items-center gap-2 font-medium">
                      <span className="rounded-sm" style={{ width: 12, height: 12, background: k.warna }} />
                      {k.kelas}
                    </span>
                  </td>
                  <td className="px-1.5 py-3 sm:px-4 text-center">{persen(k.p)}</td>
                  <td className="px-1.5 py-3 sm:px-4 text-center">{persen(k.r)}</td>
                  <td className="px-1.5 py-3 sm:px-4 text-center">{persen(k.map50)}</td>
                  <td className="px-1.5 py-3 sm:px-4 text-center">{persen(k.map5095)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-teks2">
          Kelas retak mencakup telur retak dan pecah, sesuai cara data dilabeli.
        </p>
      </section>

      <section className="hitungan-grid">
        <div>
          <h2 className="judul-bagian mb-3 text-lg font-semibold">Hitungan telur</h2>
          <div className="deret-angka">
            <div>
              <p className="text-sm text-teks2">Rata-rata meleset</p>
              <p className="angka mt-1 text-2xl font-semibold tabular-nums">{desimal(HITUNG.mae[3].nilai)}</p>
              <p className="mt-1 text-xs text-teks2">telur per foto</p>
            </div>
            <div>
              <p className="text-sm text-teks2">Hitungan tepat</p>
              <p className="angka mt-1 text-2xl font-semibold tabular-nums">{persen(HITUNG.tepat / HITUNG.foto)}</p>
              <p className="mt-1 text-xs text-teks2">
                {HITUNG.tepat} dari {HITUNG.foto} foto
              </p>
            </div>
          </div>
          <p className="mt-4 text-base text-teks">
            Test kebanyakan berisi satu telur per foto. Di foto dengan 10 telur ke atas, hitungan tepat hanya{" "}
            {persen(HITUNG.padat.tepat / HITUNG.padat.foto)}, biasanya karena telur terhitung berlebih.
          </p>
        </div>

        <figure>
          <h2 className="judul-bagian mb-3 text-lg font-semibold">Confusion matrix</h2>
          <div className="relative" style={{ aspectRatio: "4 / 3", border: "1px solid #E2E8F0", borderRadius: 12 }}>
            <Image
              src="/evaluasi/confusion_matrix_normalized.png"
              alt="Confusion matrix ternormalisasi"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-2"
            />
          </div>
          <figcaption className="mt-2 text-xs text-teks2">Bawah: label asli, kiri: tebakan model. Kolom background = kotak berlebih yang tidak ada telurnya.</figcaption>
        </figure>
      </section>

      <section className="mt-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Contoh hasil deteksi</h2>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {[
            ["tray-berhasil", "Berhasil", "Satu tray berisi 10 telur, semuanya terbaca normal.", "Katrin Bolovtsova", "https://www.pexels.com/photo/flat-lay-photography-of-eggs-on-wooden-egg-tray-6979341/"],
            ["tray-gagal", "Gagal", "Telur pecah terbaca kotor karena kuning dan pinggiran cangkang yang terbuka tampak seperti noda. Beberapa telur utuh juga terbaca kotor.", "Raquel Tinoco", "https://www.pexels.com/photo/eggs-on-the-egg-tray-7804963/"],
          ].map(([foto, judul, ket, nama, tautan]) => (
            <figure key={foto} className="papan p-4">
              <a href={`/evaluasi/${foto}.jpg`} target="_blank" rel="noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/evaluasi/${foto}.jpg`} alt={ket} className="h-auto w-full rounded-lg object-contain" />
              </a>
              <figcaption className="mt-3">
                <p className="font-semibold">{judul}</p>
                <p className="text-sm text-teks2">{ket}</p>
                <p className="mt-1 text-xs text-teks2">
                  <a href={tautan} target="_blank" rel="noreferrer" className="underline">
                    Foto: {nama} / Pexels
                  </a>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
