import type { Metadata } from "next";
import Nav from "../nav";
import { HITUNG, PER_KELAS, RINGKASAN, persen } from "./data";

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

      <p className="max-w-prose text-base text-teks">
        Test kebanyakan berisi satu telur per foto. Di foto dengan 10 telur ke atas, hitungan tepat hanya{" "}
        {persen(HITUNG.padat.tepat / HITUNG.padat.foto)}, biasanya karena telur terhitung berlebih.
      </p>
    </main>
  );
}
