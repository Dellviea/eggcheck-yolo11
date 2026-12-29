"use client";

import { useEffect, useRef, useState } from "react";
import Nav from "./nav";
import { cekKualitas, deteksiFoto, muatModel, type Model } from "./deteksi";
import { WARNA, type Deteksi, type Kelas } from "./kelas";

const PESAN = {
  bukan_gambar: "File yang dipilih bukan gambar. Pilih foto JPG atau PNG.",
  gelap: "Foto terlalu gelap atau blur. Foto ulang dengan cahaya lebih terang dan HP yang stabil.",
  kosong: "Tidak ada telur terdeteksi. Pastikan seluruh tray terlihat jelas di foto.",
  model: "Model gagal dimuat. Cek koneksi internet lalu muat ulang halaman.",
  proses: "Foto gagal diproses. Coba foto lain atau muat ulang halaman.",
};

const NAMA_KELAS: Kelas[] = ["normal", "retak", "kotor"];

// baris dan kolom tiap telur, mulai dari 1 (atas ke bawah, kiri ke kanan)
function hitungPosisi(kotak: Deteksi[], tinggiTelur: number) {
  const pusatY = (d: Deteksi) => d.y + d.h / 2;
  const pusatX = (d: Deteksi) => d.x + d.w / 2;
  const barisan: Deteksi[][] = [];
  let rata = 0;
  for (const d of [...kotak].sort((a, b) => pusatY(a) - pusatY(b))) {
    const akhir = barisan[barisan.length - 1];
    if (akhir && Math.abs(pusatY(d) - rata) <= tinggiTelur / 2) {
      akhir.push(d);
      rata += (pusatY(d) - rata) / akhir.length;
    } else {
      barisan.push([d]);
      rata = pusatY(d);
    }
  }
  const posisi = new Map<number, { baris: number; kolom: number }>();
  barisan.forEach((b, i) =>
    b.sort((p, q) => pusatX(p) - pusatX(q)).forEach((d, j) => posisi.set(d.id, { baris: i + 1, kolom: j + 1 })),
  );
  return posisi;
}

export default function Tray() {
  const model = useRef<Model | null>(null);
  const [statusModel, setStatusModel] = useState<"memuat" | "siap" | "gagal">("memuat");
  const [foto, setFoto] = useState<string | null>(null);
  const [ukuran, setUkuran] = useState({ w: 1, h: 1 });
  const [hasil, setHasil] = useState<Deteksi[] | null>(null);
  const [conf, setConf] = useState(0.25);
  const [error, setError] = useState<keyof typeof PESAN | null>(null);
  const [kualitas, setKualitas] = useState<"gelap" | null>(null);
  const [proses, setProses] = useState(false);
  const [sembunyi, setSembunyi] = useState<Kelas[]>([]);
  const [sorot, setSorot] = useState<number | null>(null);

  const papan = useRef<HTMLDivElement>(null);
  const [layar, setLayar] = useState({ w: 0, h: 0 });

  // ukuran area foto di layar, supaya label tetap terbaca di HP maupun laptop
  useEffect(() => {
    const el = papan.current;
    if (!el) return;
    const pantau = new ResizeObserver(([e]) => setLayar({ w: e.contentRect.width, h: e.contentRect.height }));
    pantau.observe(el);
    return () => pantau.disconnect();
  }, []);

  useEffect(() => {
    let batal = false;
    muatModel()
      .then((m) => {
        if (batal) return;
        model.current = m;
        setStatusModel("siap");
      })
      .catch(() => {
        if (batal) return;
        setStatusModel("gagal");
        setError("model");
      });
    return () => {
      batal = true;
    };
  }, []);

  const lolos = (hasil ?? []).filter((d) => d.conf >= conf);
  // potongan telur di tepi foto (jauh lebih sempit/pendek dari yang lain) tidak ikut dihitung
  const tengah = (n: number[]) => [...n].sort((a, b) => a - b)[Math.floor(n.length / 2)] ?? 0;
  const lebarUmum = tengah(lolos.map((d) => d.w));
  const tinggiUmum = tengah(lolos.map((d) => d.h));
  const kotak = lolos.filter((d) => {
    const tepiSamping = d.x <= 2 || d.x + d.w >= ukuran.w - 2;
    const tepiAtasBawah = d.y <= 2 || d.y + d.h >= ukuran.h - 2;
    return !((tepiSamping && d.w < lebarUmum * 0.5) || (tepiAtasBawah && d.h < tinggiUmum * 0.5));
  });
  const jumlah = (kelas: Kelas) => kotak.filter((d) => d.kelas === kelas).length;
  const total = kotak.length;
  const layak = total ? Math.round((jumlah("normal") / total) * 100) : 0;
  const tunggu = proses || hasil === null;
  const kosong = hasil !== null && !proses && total === 0;
  const skala = Math.min(layar.w / ukuran.w, layar.h / ukuran.h) || 1;
  const font = 13 / skala; // selalu sekitar 13 px di layar
  const bermasalah = kotak.filter((d) => d.kelas !== "normal");
  const nomor = (id: number) => bermasalah.findIndex((d) => d.id === id) + 1;
  const posisi = hitungPosisi(kotak, tengah(kotak.map((d) => d.h)));
  const teksPosisi = (id: number) => {
    const p = posisi.get(id);
    return p ? `Baris ${p.baris}, Kolom ${p.kolom}` : "";
  };
  const pesan: (keyof typeof PESAN | null)[] = [error, kualitas, kosong ? "kosong" : null];

  async function pakaiContoh(nama: string) {
    try {
      const blob = await (await fetch(`/contoh/${nama}.jpg`)).blob();
      pilihFile(new File([blob], `${nama}.jpg`, { type: "image/jpeg" }));
    } catch {
      setError("proses");
    }
  }

  // telur diurutkan per baris lalu kolom, koordinat dalam piksel foto asli
  const dataTelur = () =>
    kotak
      .map((d) => ({ d, ...posisi.get(d.id)! }))
      .sort((a, b) => a.baris - b.baris || a.kolom - b.kolom)
      .map(({ d, baris, kolom }) => ({
        baris,
        kolom,
        kelas: d.kelas,
        status: d.kelas === "normal" ? "layak" : "cek",
        keyakinan: Number(d.conf.toFixed(2)),
        kotak: { x: Math.round(d.x), y: Math.round(d.y), lebar: Math.round(d.w), tinggi: Math.round(d.h) },
      }));

  function simpan(isi: string, tipe: string, nama: string) {
    const url = URL.createObjectURL(new Blob([isi], { type: tipe }));
    const a = document.createElement("a");
    a.href = url;
    a.download = nama;
    a.click();
    URL.revokeObjectURL(url);
  }

  function unduhJson() {
    const isi = {
      waktu: new Date().toISOString(),
      total,
      normal: jumlah("normal"),
      retak: jumlah("retak"),
      kotor: jumlah("kotor"),
      layak_persen: layak,
      telur: dataTelur(),
    };
    simpan(JSON.stringify(isi, null, 2), "application/json", "hasil-eggcheck.json");
  }

  function unduhCsv() {
    const baris = dataTelur().map(
      (t, i) =>
        [i + 1, t.baris, t.kolom, t.kelas, t.status, t.keyakinan.toFixed(2), t.kotak.x, t.kotak.y, t.kotak.lebar, t.kotak.tinggi].join(","),
    );
    const kepala = "no,baris,kolom,kelas,status,keyakinan,x,y,lebar,tinggi";
    simpan([kepala, ...baris].join("\n") + "\n", "text/csv", "hasil-eggcheck.csv");
  }

  // foto beserta kotak dan ringkasan, disimpan sebagai JPG
  async function unduh() {
    const img = new Image();
    img.src = foto!;
    await img.decode();
    const huruf = Math.max(14, Math.round(ukuran.w * 0.02));
    const kanvas = document.createElement("canvas");
    kanvas.width = ukuran.w;
    kanvas.height = ukuran.h + huruf * 3;
    const ctx = kanvas.getContext("2d")!;
    ctx.fillStyle = "#2b2118";
    ctx.fillRect(0, 0, kanvas.width, kanvas.height);
    ctx.drawImage(img, 0, 0);
    ctx.font = `700 ${huruf}px sans-serif`;
    ctx.lineWidth = Math.max(2, huruf / 6);
    for (const d of kotak) {
      ctx.strokeStyle = ctx.fillStyle = WARNA[d.kelas];
      ctx.strokeRect(d.x, d.y, d.w, d.h);
      if (d.kelas !== "normal") ctx.fillText(`${nomor(d.id)} ${d.kelas}`, d.x + 6, d.y + huruf);
    }
    ctx.fillStyle = "#fff";
    ctx.fillText(
      `Total ${total} · normal ${jumlah("normal")} · retak ${jumlah("retak")} · kotor ${jumlah("kotor")}`,
      huruf,
      ukuran.h + huruf * 2,
    );
    const a = document.createElement("a");
    a.href = kanvas.toDataURL("image/jpeg", 0.9);
    a.download = "hasil-eggcheck.jpg";
    a.click();
  }

  function pilihFile(file?: File) {
    if (!file || proses || statusModel !== "siap") return;
    if (!file.type.startsWith("image/")) {
      setError("bukan_gambar");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError("bukan_gambar");
    };
    img.onload = async () => {
      if (foto) URL.revokeObjectURL(foto);
      setError(null);
      setKualitas(cekKualitas(img) ? "gelap" : null);
      setUkuran({ w: img.naturalWidth, h: img.naturalHeight });
      setFoto(url);
      setSorot(null);
      setHasil(null);
      setProses(true);
      // beri waktu browser menggambar lapisan proses sebelum inferensi
      await new Promise((r) => setTimeout(r, 30));
      try {
        setHasil(await deteksiFoto(model.current!, img));
      } catch {
        setError("proses");
      }
      setProses(false);
    };
    img.src = url;
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl md:h-dvh flex-col px-4 py-4 md:py-6">
      <header className="mb-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 md:mb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">EggCheck</h1>
          <p className="mt-1 text-teks2">Foto satu tray, lihat hasilnya</p>
          {statusModel === "memuat" && (
            <p role="status" className="mt-1 flex items-center gap-2 text-xs text-teks2">
              <span className="spinner" aria-hidden="true" />
              Memuat model…
            </p>
          )}
        </div>
        <Nav />
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3 md:grid md:grid-cols-[2fr_1fr] md:grid-rows-[minmax(0,1fr)] md:gap-8">
        <section className="flex min-h-0 flex-1 flex-col">
          <div
            ref={papan}
            className={`papan relative overflow-hidden ${foto ? "area-foto" : "area-kosong"}`}
            style={{ "--rasio": foto ? `${ukuran.w} / ${ukuran.h}` : "4 / 3" } as React.CSSProperties}
          >
            {foto ? (
              <svg
                viewBox={`0 0 ${ukuran.w} ${ukuran.h}`}
                className="h-full w-full"
                role="img"
                aria-label="Foto tray dengan kotak deteksi"
              >
                <image href={foto} width={ukuran.w} height={ukuran.h} />
                {kotak
                  .filter((d) => !sembunyi.includes(d.kelas))
                  .map((d) => (
                  <g
                    key={d.id}
                    opacity={sorot === null || sorot === d.id ? 1 : 0.3}
                    onMouseEnter={() => setSorot(d.id)}
                    onMouseLeave={() => setSorot(null)}
                  >
                    <rect
                      x={d.x}
                      y={d.y}
                      width={d.w}
                      height={d.h}
                      rx={Math.min(d.w, d.h) * 0.12}
                      fill="transparent"
                      stroke={WARNA[d.kelas]}
                      strokeWidth={sorot === d.id ? 4 : 2}
                      vectorEffect="non-scaling-stroke"
                    />
                    {(d.kelas !== "normal" || sorot === d.id) && (
                      <text
                        x={d.x + 3 / skala}
                        y={d.y + font}
                        fontSize={font}
                        fill={WARNA[d.kelas]}
                        stroke="#0f172a"
                        strokeWidth={3 / skala}
                        paintOrder="stroke"
                        fontWeight="700"
                      >
                        {d.kelas === "normal" ? d.kelas : `${nomor(d.id)} ${d.kelas}`}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            ) : (
              <div className="sampul flex h-full flex-col justify-end gap-5 p-5 md:p-8">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Cek satu tray telur dari satu foto</h2>
                  <p className="mt-2 max-w-prose">Untuk distributor telur: telur retak dan kotor ditandai langsung di browser, lengkap dengan posisinya di tray dan data yang bisa diunduh. Fotomu tidak dikirim ke mana pun.</p>
                </div>
                <div>
                  <p className="mb-2 font-medium">Belum punya foto? Coba salah satu:</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[["tray", "Satu baris penuh"], ["kiri", "Sisi kiri"], ["kanan", "Sisi kanan"]].map(([nama, teks]) => (
                      <button key={nama} type="button" disabled={statusModel !== "siap"} onClick={() => pakaiContoh(nama)} className="contoh">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/contoh/${nama}.jpg`} alt="" className="aspect-[4/3] w-full object-cover" />
                        <span className="block py-1.5 text-sm">{teks}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {proses && (
              <div role="status" className="lapisan-proses absolute inset-0 flex items-center justify-center gap-2 text-sm">
                <span className="spinner" aria-hidden="true" />
                Mendeteksi telur…
              </div>
            )}
          </div>

        </section>

        <section className="min-h-0 space-y-3 md:space-y-5 md:overflow-y-auto">
          {!tunggu && total > 0 && (
            <p role="status" className={`vonis ${bermasalah.length ? "vonis-awas" : "vonis-aman"}`}>
              {bermasalah.length
                ? `${bermasalah.length} dari ${total} telur perlu dicek`
                : `${total} telur terdeteksi, tidak ada yang bermasalah`}
            </p>
          )}

          {foto && <div className="ringkasan">
            <Kartu label="Total" angka={total} ket="telur" tunggu={tunggu} />
            <Kartu label="Layak" angka={`${layak}%`} ket={`${jumlah("normal")} normal`} tunggu={tunggu} />
            <Kartu
              label="Masalah"
              angka={jumlah("retak") + jumlah("kotor")}
              ket={`${jumlah("retak")} retak · ${jumlah("kotor")} kotor`}
              warnaAngka="#C62828"
              tunggu={tunggu}
            />
          </div>}

          {!tunggu && total > 0 && (
            <div>
              <p className="text-sm font-medium">Peta tray</p>
              <div className="peta relative mt-2 w-full" style={{ aspectRatio: `${ukuran.w} / ${ukuran.h}` }}>
                {kotak.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-label={`Telur ${d.kelas}, ${teksPosisi(d.id)}`}
                    title={`${d.kelas} · ${teksPosisi(d.id)}`}
                    onClick={() => setSorot(sorot === d.id ? null : d.id)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full text-xs font-bold"
                    style={{
                      left: `${((d.x + d.w / 2) / ukuran.w) * 100}%`,
                      top: `${((d.y + d.h / 2) / ukuran.h) * 100}%`,
                      width: `${(d.w / ukuran.w) * 75}%`,
                      aspectRatio: "1",
                      background: WARNA[d.kelas],
                      outline: sorot === d.id ? "3px solid #fff" : "none",
                    }}
                  >
                    {d.kelas === "normal" ? "" : nomor(d.id)}
                  </button>
                ))}
              </div>
              <button type="button" onClick={unduh} className="tombol-unduh mt-3 w-full rounded-md py-2.5 font-medium">
                Unduh gambar
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button type="button" onClick={unduhJson} className="tombol-unduh rounded-md py-2.5 font-medium">
                  Unduh data (JSON)
                </button>
                <button type="button" onClick={unduhCsv} className="tombol-unduh rounded-md py-2.5 font-medium">
                  Unduh data (CSV)
                </button>
              </div>
            </div>
          )}

          <div>
            <div className="flex flex-col gap-2">
              {[
                { teks: "Ambil foto", kamera: true },
                { teks: "Pilih dari galeri", kamera: false },
              ].map(({ teks, kamera }) => (
                <label
                  key={teks}
                  aria-disabled={proses || statusModel !== "siap"}
                  className={`tombol-foto flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-8 py-3 font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teks2 ${
                    kamera ? "tombol-kamera" : "tombol-galeri"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    {kamera ? (
                      <>
                        <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" strokeLinejoin="round" />
                        <circle cx="12" cy="13" r="3.5" />
                      </>
                    ) : (
                      <>
                        <rect x="4" y="5" width="16" height="14" rx="1.5" />
                        <path d="M4 16l4.5-4.5 3.5 3.5 3-3 5 5" strokeLinejoin="round" />
                      </>
                    )}
                  </svg>
                  {proses ? (
                    "Memproses…"
                  ) : kamera ? (
                    teks
                  ) : (
                    <>
                      <span className="teks-sentuh">{teks}</span>
                      <span className="teks-mouse">Pilih foto</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    capture={kamera ? "environment" : undefined}
                    disabled={proses || statusModel !== "siap"}
                    className="sr-only"
                    onChange={(e) => {
                      pilihFile(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="conf" className="font-medium">
                Tingkat keyakinan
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
              disabled={proses}
              onChange={(e) => setConf(Number(e.target.value))}
              className="mt-3 w-full"
              style={{ accentColor: "#c2410c" }}
            />
            <div className="mt-1 flex justify-between text-[11px] text-teks2">
              <span>longgar</span>
              <span>ketat</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium">Kelas</p>
            <ul className="mt-1">
              {NAMA_KELAS.map((kelas) => {
                const mati = sembunyi.includes(kelas);
                return (
                  <li key={kelas} className="baris-kelas-item">
                    <button
                      type="button"
                      aria-pressed={!mati}
                      title={mati ? "Tampilkan kotak" : "Sembunyikan kotak"}
                      onClick={() => {
                        setSorot(null);
                        setSembunyi(mati ? sembunyi.filter((k) => k !== kelas) : [...sembunyi, kelas]);
                      }}
                      className="flex w-full items-center justify-between py-2 text-sm"
                      style={{ opacity: mati ? 0.45 : 1 }}
                    >
                      <span className="flex items-center gap-2">
                        <span className="size-3 rounded-full" style={{ background: WARNA[kelas] }} />
                        <span style={{ textDecoration: mati ? "line-through" : "none" }}>{kelas}</span>
                      </span>
                      <span className="angka font-semibold">{tunggu ? "–" : jumlah(kelas)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {!tunggu && bermasalah.length > 0 && (
            <div>
              <p className="text-sm font-medium">Telur yang perlu dicek</p>
              <ul className="mt-2 space-y-2">
                {bermasalah.map((d, i) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      aria-pressed={sorot === d.id}
                      onClick={() => setSorot(sorot === d.id ? null : d.id)}
                      className="papan flex w-full items-center gap-3 p-2 text-left text-sm"
                    >
                      <svg viewBox={`${d.x} ${d.y} ${d.w} ${d.h}`} className="size-14 shrink-0" aria-hidden="true">
                        <image href={foto!} width={ukuran.w} height={ukuran.h} />
                      </svg>
                      <span className="font-medium">
                        {i + 1}. {d.kelas} · {teksPosisi(d.id)}
                      </span>
                      <span className="ml-auto tabular-nums text-teks2">{Math.round(d.conf * 100)}%</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

          )}
          {!foto && (
            <div className="papan p-4">
              <p className="font-semibold">Biar hasilnya akurat</p>
              <ul className="mt-2 space-y-2 text-sm">
                <li>📷 Foto dari atas, seluruh tray masuk bingkai</li>
                <li>💡 Cahaya terang dan merata, tanpa bayangan</li>
                <li>✋ Tahan HP stabil supaya tidak blur</li>
                <li>🔎 Cek ulang telur yang ditandai</li>
              </ul>
            </div>
        )}

          {pesan.map(
            (k) =>
              k && (
                <p key={k} role="alert" className="papan p-4 text-sm" style={{ background: "#FEF2F2", borderColor: "#FECACA" }}>
                  {PESAN[k]}
                </p>
              ),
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
  warnaAngka,
  tunggu,
}: {
  label: string;
  angka: number | string;
  ket: string;
  warnaAngka?: string;
  tunggu?: boolean;
}) {
  return (
    <div className="py-1">
      <p className="text-sm text-teks2">{label}</p>
      <p
        className={`angka mt-1 text-2xl font-semibold tabular-nums ${tunggu ? "berkedip" : ""}`}
        style={warnaAngka ? { color: warnaAngka } : undefined}
      >
        {tunggu ? "–" : angka}
      </p>
      <p className="mt-1 text-xs text-teks2">{tunggu ? " " : ket}</p>
    </div>
  );
}
