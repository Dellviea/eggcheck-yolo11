import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../nav";
import { HITUNG, PER_KELAS, RINGKASAN, desimal, persen } from "./data";

export const metadata: Metadata = { title: "Evaluasi | EggCheck" };

const kartu = { border: "1px solid #D3DFEC" };

export default function Evaluasi() {
  const perKelas = HITUNG.mae.slice(0, 3);
  const total = HITUNG.mae[3];
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4 md:py-6">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Seberapa akurat modelnya</p>
        </div>
        <Nav />
      </header>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Ringkasan</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {RINGKASAN.map((r) => (
            <div key={r.label} className="rounded-2xl bg-kartu p-4" style={kartu}>
              <p className="text-sm text-teks2">{r.label}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{persen(r.nilai)}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-teks2">
          Diuji pada {HITUNG.foto} foto yang tidak dipakai saat training.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Per kelas</h2>
        <div className="overflow-x-auto rounded-2xl bg-kartu" style={kartu}>
          <table className="w-full text-left text-sm">
            <thead className="text-teks2">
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
                <tr key={k.kelas} style={{ borderTop: "1px solid #D3DFEC" }}>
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
        <h2 className="mb-3 text-lg font-semibold">Akurasi hitung</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-kartu p-4" style={kartu}>
            <p className="text-sm text-teks2">Rata-rata meleset</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">{desimal(total.nilai)}</p>
            <p className="mt-1 text-xs text-teks2">
              telur per foto (normal {desimal(perKelas[0].nilai)}, retak {desimal(perKelas[1].nilai)}, kotor{" "}
              {desimal(perKelas[2].nilai)})
            </p>
          </div>
          <div className="rounded-2xl bg-kartu p-4" style={kartu}>
            <p className="text-sm text-teks2">Hitungan tepat</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">{persen(HITUNG.tepat / HITUNG.foto)}</p>
            <p className="mt-1 text-xs text-teks2">
              {HITUNG.tepat} dari {HITUNG.foto} foto tepat di semua kelas
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Catatan</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-teks2">
          <li>
            Data test berasal dari dataset publik dan kebanyakan berisi satu telur per foto, jadi di foto tray yang
            padat akurasinya bisa lebih rendah.
          </li>
          <li>Kesalahan paling sering: telur retak dan kotor tertukar, dan telur terlewat di tray yang penuh.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Grafik</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <figure className="rounded-2xl bg-kartu p-3" style={kartu}>
            <Image
              src="/evaluasi/confusion_matrix_normalized.png"
              alt="Confusion matrix ternormalisasi"
              width={3000}
              height={2250}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-2 text-xs text-teks2">Confusion matrix: telur mana yang tertukar kelasnya.</figcaption>
          </figure>
          <figure className="rounded-2xl bg-kartu p-3" style={kartu}>
            <Image
              src="/evaluasi/BoxPR_curve.png"
              alt="Kurva precision-recall"
              width={2250}
              height={1500}
              className="h-auto w-full rounded-lg"
            />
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
