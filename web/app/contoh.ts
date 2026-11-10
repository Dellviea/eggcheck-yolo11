export type Kelas = "normal" | "retak" | "kotor";

export type Kotak = { id: number; kelas: Kelas; conf: number; cx: number; cy: number };

export const WARNA: Record<Kelas, string> = {
  normal: "#5E9E57",
  retak: "#E0676A",
  kotor: "#E3A33B",
};

export const UKURAN_KOTAK = { w: 46, h: 54 };

const RETAK = [4, 13, 21];
const KOTOR = [8, 17, 26, 29];

// grid 6 x 5 telur di kanvas 400 x 300
export const DATA_CONTOH: Kotak[] = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  kelas: RETAK.includes(i) ? "retak" : KOTOR.includes(i) ? "kotor" : "normal",
  conf: 0.4 + ((i * 37) % 60) / 100,
  cx: 50 + (i % 6) * 60,
  cy: 38 + Math.floor(i / 6) * 56,
}));
