import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../nav";
import { HITUNG, PER_KELAS, RINGKASAN, desimal, persen } from "./data";

export const metadata: Metadata = { title: "Evaluasi | EggCheck" };

const kartu = { border: "1px solid #E2E8F0" };

export default function Evaluasi() {
  const perKelas = HITUNG.mae.slice(0, 3);
  const total = HITUNG.mae[3];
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {RINGKASAN.map((r) => (
            <div key={r.label} className="rounded-lg bg-white p-4" style={kartu}>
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
                <th className="px-4 py-3 font-medium">Kelas</th>
                <th className="px-4 py-3 text-center font-medium">Precision</th>
                <th className="px-4 py-3 text-center font-medium">Recall</th>
                <th className="px-4 py-3 text-center font-medium">mAP50</th>
                <th className="px-4 py-3 text-center font-medium">mAP50-95</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {PER_KELAS.map((k) => (
                <tr key={k.kelas} style={{ borderTop: "1px solid #E2E8F0" }}>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2 font-medium">
                      <span className="rounded-sm" style={{ width: 12, height: 12, background: k.warna }} />
                      {k.kelas}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">{persen(k.p)}</td>
                  <td className="px-4 py-3 text-center">{persen(k.r)}</td>
                  <td className="px-4 py-3 text-center">{persen(k.map50)}</td>
                  <td className="px-4 py-3 text-center">{persen(k.map5095)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-teks2">
          Kelas retak mencakup telur retak dan pecah, sesuai cara data dilabeli.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Akurasi hitung</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white p-4" style={kartu}>
            <p className="text-sm text-teks2">Rata-rata meleset</p>
            <p className="angka mt-1 text-2xl font-semibold tabular-nums">{desimal(total.nilai)}</p>
            <p className="mt-1 text-xs text-teks2">
              telur per foto (normal {desimal(perKelas[0].nilai)}, retak {desimal(perKelas[1].nilai)}, kotor{" "}
              {desimal(perKelas[2].nilai)})
            </p>
          </div>
          <div className="rounded-lg bg-white p-4" style={kartu}>
            <p className="text-sm text-teks2">Hitungan tepat</p>
            <p className="angka mt-1 text-2xl font-semibold tabular-nums">{persen(HITUNG.tepat / HITUNG.foto)}</p>
            <p className="mt-1 text-xs text-teks2">
              {HITUNG.tepat} dari {HITUNG.foto} foto tepat di semua kelas
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Catatan</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-teks max-w-prose">
          <li>
            Data test berasal dari dataset publik dan kebanyakan berisi satu telur per foto, jadi di foto tray yang
            padat akurasinya bisa lebih rendah.
          </li>
          <li>Kesalahan paling sering: model menghitung telur berlebih di tray yang padat. Retak dan kotor jarang tertukar.</li>
          <li>
            Di foto berisi lebih dari satu telur, hitungan tepat {persen(HITUNG.banyak.tepat / HITUNG.banyak.foto)} (
            {HITUNG.banyak.tepat} dari {HITUNG.banyak.foto} foto). Di foto dengan 10 telur ke atas,{" "}
            {persen(HITUNG.padat.tepat / HITUNG.padat.foto)} ({HITUNG.padat.tepat} dari {HITUNG.padat.foto} foto).
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="judul-bagian mb-3 text-lg font-semibold">Grafik</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <figure className="rounded-lg bg-white p-3" style={kartu}>
            <div className="relative rounded-lg bg-white" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/evaluasi/confusion_matrix_normalized.png"
                alt="Confusion matrix ternormalisasi"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-2 text-xs text-teks2">Confusion matrix. Baris = prediksi model, kolom = label asli. Kolom background berarti kotak berlebih yang tidak ada telurnya.</figcaption>
          </figure>
          <figure className="rounded-lg bg-white p-3" style={kartu}>
            <div className="relative rounded-lg bg-white" style={{ aspectRatio: "4 / 3" }}>
              <Image
                src="/evaluasi/BoxPR_curve.png"
                alt="Kurva precision-recall"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-2 text-xs text-teks2">Kurva precision dan recall tiap kelas.</figcaption>
          </figure>
        </div>
        <p className="mt-3 text-sm text-teks2">
          Grafik dari data validasi (455 foto) saat training, jadi angkanya sedikit berbeda dari tabel di atas yang
          memakai data test.
        </p>
      </section>

      <p className="text-xs text-teks2">Model YOLO11n, 50 epoch, gambar 640 px.</p>
    </main>
  );
}
