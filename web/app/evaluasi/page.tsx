import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../nav";
import { HITUNG, PER_KELAS, RINGKASAN, desimal, persen } from "./data";

export const metadata: Metadata = { title: "Evaluasi | EggCheck" };

const kartu = { border: "1px solid #D3DFEC" };

export default function Evaluasi() {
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
                <th className="px-4 py-3 font-medium">Precision</th>
                <th className="px-4 py-3 font-medium">Recall</th>
                <th className="px-4 py-3 font-medium">mAP50</th>
                <th className="px-4 py-3 font-medium">mAP50-95</th>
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
                  <td className="px-4 py-3">{persen(k.p)}</td>
                  <td className="px-4 py-3">{persen(k.r)}</td>
                  <td className="px-4 py-3">{persen(k.map50)}</td>
                  <td className="px-4 py-3">{persen(k.map5095)}</td>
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
        <h2 className="mb-3 text-lg font-semibold">Akurasi hitungan</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {HITUNG.mae.map((m) => (
            <div key={m.label} className="rounded-2xl bg-kartu p-4" style={kartu}>
              <p className="text-sm text-teks2">Meleset {m.label.toLowerCase()}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{desimal(m.nilai)}</p>
              <p className="text-xs text-teks2">telur per foto</p>
            </div>
          ))}
          <div className="col-span-2 rounded-2xl bg-kartu p-4 sm:col-span-1" style={kartu}>
            <p className="text-sm text-teks2">Hitungan tepat</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{persen(HITUNG.tepat / HITUNG.foto)}</p>
            <p className="text-xs text-teks2">
              {HITUNG.tepat} dari {HITUNG.foto} foto
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-teks2">
          Rata-rata selisih jumlah telur per foto antara hasil model dan label asli. Makin kecil makin baik.
        </p>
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
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Perlu diingat</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-teks2">
          <li>Sebagian besar foto uji hanya berisi satu telur, jadi angka di atas lebih tinggi dari kondisi tray asli.</li>
          <li>Hitungan paling sering meleset di tray yang sangat padat, dan pada retak tunggal yang terbaca normal atau kotor.</li>
          <li>Pengujian dengan foto tray sendiri menyusul.</li>
        </ul>
      </section>
    </main>
  );
}
