export type Kelas = "normal" | "retak" | "kotor";

export const WARNA: Record<Kelas, string> = {
  normal: "#5E9E57",
  retak: "#E0676A",
  kotor: "#E3A33B",
};

export type Deteksi = { id: number; kelas: Kelas; conf: number; x: number; y: number; w: number; h: number };
