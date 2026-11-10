"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Nav from "./nav";
import { DATA_CONTOH, KANVAS, UKURAN_KOTAK, WARNA, type Kelas } from "./contoh";

const PESAN_ERROR = {
  bukan_gambar: "File yang dipilih bukan gambar. Pilih foto JPG atau PNG.",
  gelap: "Foto terlalu gelap atau blur. Foto ulang dengan cahaya lebih terang dan HP yang stabil.",
  kosong: "Tidak ada telur terdeteksi. Pastikan seluruh tray terlihat jelas di foto.",
  model: "Model gagal dimuat. Cek koneksi internet lalu muat ulang halaman.",
};

type KunciError = keyof typeof PESAN_ERROR;

const NAMA_KELAS: Kelas[] = ["normal", "retak", "kotor"];

export default function Tray() {
  const params = useSearchParams();
  const errorAwal = params.get("error");
  // pratinjau: ?status=memuat / memproses
  const memuatModel = params.get("status") === "memuat";
  const memproses = params.get("status") === "memproses";
  const sibuk = memuatModel || memproses;
  const [foto, setFoto] = useState<string | null>(null);
  const [ukuran, setUkuran] = useState(KANVAS);
  const [conf, setConf] = useState(0.25);
  const [error, setError] = useState<KunciError | null>(
    errorAwal && errorAwal in PESAN_ERROR ? (errorAwal as KunciError) : null,
  );
  const [tarik, setTarik] = useState(false);

  const kotak = memproses ? [] : DATA_CONTOH.filter((k) => k.conf >= conf);
  const jumlah = (kelas: Kelas) => kotak.filter((k) => k.kelas === kelas).length;
  const total = kotak.length;
  const layak = total ? Math.round((jumlah("normal") / total) * 100) : 0;

  // kotak contoh dihitung di kanvas 480x300
  const sx = ukuran.w / KANVAS.w;
  const sy = ukuran.h / KANVAS.h;

  function pilihFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("bukan_gambar");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (foto) URL.revokeObjectURL(foto);
      setError(null);
      setUkuran({ w: img.naturalWidth, h: img.naturalHeight });
      setFoto(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("bukan_gambar");
    };
    img.src = url;
  }

  return (
    <main className="mx-auto flex h-dvh w-full max-w-6xl flex-col px-4 py-4 md:py-6">
      <header className="mb-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 md:mb-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Foto satu tray, lihat hasilnya</p>
          {memuatModel && (
            <p role="status" className="mt-1 flex items-center gap-2 text-xs text-teks2">
              <span className="spinner" aria-hidden="true" />
              Memuat model…
            </p>
          )}
        </div>
        <Nav />
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3 md:grid md:grid-cols-[3fr_2fr] md:grid-rows-[minmax(0,1fr)] md:gap-8">
        <section className="flex min-h-0 flex-1 flex-col">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setTarik(true);
            }}
            onDragLeave={() => setTarik(false)}
            onDrop={(e) => {
              e.preventDefault();
              setTarik(false);
              pilihFile(e.dataTransfer.files[0]);
            }}
            className={`relative min-h-40 flex-1 overflow-hidden rounded-3xl border ${
              foto ? "bg-kartu" : "bg-garis"
            } ${
              tarik ? "border-teks2" : "border-garis"
            }`}
          >
            <svg
              viewBox={`0 0 ${ukuran.w} ${ukuran.h}`}
              className="h-full w-full"
              role="img"
              aria-label="Foto tray dengan kotak deteksi"
            >
              {foto ? (
                <image href={foto} width={ukuran.w} height={ukuran.h} />
              ) : (
                <>
                  <rect width={ukuran.w} height={ukuran.h} fill="#d3dfec" />
                  {DATA_CONTOH.map((k) => (
                    <ellipse
                      key={k.id}
                      cx={k.cx}
                      cy={k.cy}
                      rx="16"
                      ry="20"
                      fill={k.kelas === "kotor" ? "#bfa27f" : "#f4ebdd"}
                    />
                  ))}
                </>
              )}
              {kotak.map((k) => (
                <rect
                  key={k.id}
                  x={foto ? (k.cx - UKURAN_KOTAK.w / 2) * sx : k.cx - UKURAN_KOTAK.w / 2}
                  y={foto ? (k.cy - UKURAN_KOTAK.h / 2) * sy : k.cy - UKURAN_KOTAK.h / 2}
                  width={foto ? UKURAN_KOTAK.w * sx : UKURAN_KOTAK.w}
                  height={foto ? UKURAN_KOTAK.h * sy : UKURAN_KOTAK.h}
                  rx="6"
                  fill="none"
                  stroke={WARNA[k.kelas]}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            {memproses && (
              <div role="status" className="lapisan-proses absolute inset-0 flex items-center justify-center gap-2 text-sm">
                <span className="spinner" aria-hidden="true" />
                Mendeteksi telur…
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-teks2">
            <ul className="flex gap-4">
              {NAMA_KELAS.map((kelas) => (
                <li key={kelas} className="flex items-center gap-1.5">
                  <span className="size-3 rounded-sm" style={{ background: WARNA[kelas] }} />
                  {kelas}
                </li>
              ))}
            </ul>
            <span className="text-xs">Data contoh, deteksi belum aktif</span>
          </div>
        </section>

        <section className="space-y-3 md:space-y-5 md:overflow-y-auto">
          <div className="grid grid-cols-3 gap-3">
            <Kartu label="Total" angka={total} ket="telur" tunggu={sibuk} />
            <Kartu label="Layak" angka={`${layak}%`} ket={`${jumlah("normal")} normal`} tunggu={sibuk} />
            <Kartu
              label="Masalah"
              angka={jumlah("retak") + jumlah("kotor")}
              ket={`${jumlah("retak")} retak · ${jumlah("kotor")} kotor`}
              bg="#FBEAEA"
              warnaAngka="#B33A3A"
              tunggu={sibuk}
            />
          </div>

          <div>
            <label aria-disabled={sibuk} className="tombol-foto flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3.5 font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teks2">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" strokeLinejoin="round" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
              {memproses ? "Memproses…" : "Foto tray"}
              <input
                type="file"
                accept="image/*"
                disabled={sibuk}
                className="sr-only"
                onChange={(e) => {
                  pilihFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            <p className="mt-2 hidden text-center text-xs text-teks2 md:block">atau tarik foto ke area di sebelah kiri</p>
          </div>

          <div className="rounded-2xl bg-kartu p-4">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="conf" className="font-medium">
                Confidence
              </label>
              <span className="tabular-nums text-teks2">{conf.toFixed(2)}</span>
            </div>
            <input
              id="conf"
              type="range"
              min="0.05"
              max="0.95"
              step="0.05"
              value={conf}
              disabled={memproses}
              onChange={(e) => setConf(Number(e.target.value))}
              className="mt-3 w-full"
              style={{ accentColor: "#2D3A48" }}
            />
            <div className="mt-1 flex justify-between text-[11px] text-teks2">
              <span>longgar</span>
              <span>ketat</span>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-2xl border border-retak/40 bg-retak/10 p-4 text-sm">
              {PESAN_ERROR[error]}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

function Kartu({
  label,
  angka,
  ket,
  bg,
  warnaAngka,
  tunggu,
}: {
  label: string;
  angka: number | string;
  ket: string;
  bg?: string;
  warnaAngka?: string;
  tunggu?: boolean;
}) {
  return (
    <div
      className="rounded-2xl bg-kartu p-4"
      style={{ border: "1px solid #D3DFEC", ...(bg && { background: bg }) }}
    >
      <p className="text-sm text-teks2">{label}</p>
      <p
        className={`mt-1 text-3xl font-semibold tabular-nums ${tunggu ? "berkedip" : ""}`}
        style={warnaAngka ? { color: warnaAngka } : undefined}
      >
        {tunggu ? "–" : angka}
      </p>
      <p className="mt-1 text-xs text-teks2">{tunggu ? " " : ket}</p>
    </div>
  );
}
