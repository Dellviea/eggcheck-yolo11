// angka dari hasil/reports (test publik, 314 gambar)
export const RINGKASAN = [
  { label: "mAP50", nilai: 0.973 },
  { label: "mAP50-95", nilai: 0.956 },
  { label: "Precision", nilai: 0.939 },
  { label: "Recall", nilai: 0.943 },
];

export const PER_KELAS = [
  { kelas: "normal", warna: "#5E9E57", p: 0.923, r: 0.968, map50: 0.98, map5095: 0.961 },
  { kelas: "retak", warna: "#E0676A", p: 0.956, r: 0.92, map50: 0.973, map5095: 0.953 },
  { kelas: "kotor", warna: "#E3A33B", p: 0.938, r: 0.941, map50: 0.966, map5095: 0.956 },
];

export const HITUNG = {
  mae: [
    { label: "Normal", nilai: 0.09 },
    { label: "Retak", nilai: 0.15 },
    { label: "Kotor", nilai: 0.15 },
    { label: "Total", nilai: 0.19 },
  ],
  tepat: 255,
  foto: 314,
  // foto berisi lebih dari satu telur, dan foto dengan 10 telur ke atas
  banyak: { tepat: 57, foto: 97 },
  padat: { tepat: 14, foto: 37 },
};

export const persen = (x: number) => (x * 100).toFixed(1).replace(".", ",") + "%";
export const desimal = (x: number) => x.toFixed(2).replace(".", ",");
