import type * as Ort from "onnxruntime-web/wasm";
import type { Deteksi, Kelas } from "./kelas";

export type Model = { ort: typeof Ort; sesi: Ort.InferenceSession; kelas: Kelas[]; ukuran: number };

export const CONF_MIN = 0.05;
const IOU_NMS = 0.5;

export async function muatModel(): Promise<Model> {
  const ort = await import("onnxruntime-web/wasm");
  ort.env.wasm.wasmPaths = "/ort/";
  ort.env.wasm.numThreads = 1;
  const meta = await (await fetch("/models/meta.json")).json();
  const sesi = await ort.InferenceSession.create("/models/eggcheck.onnx", { executionProviders: ["wasm"] });
  return { ort, sesi, kelas: meta.classes, ukuran: meta.imgsz };
}

// letterbox ke ukuran x ukuran, sisi kosong diisi abu 114 seperti saat training
export function siapkanGambar(img: HTMLImageElement, ukuran: number) {
  const skala = Math.min(ukuran / img.naturalWidth, ukuran / img.naturalHeight);
  const w = Math.round(img.naturalWidth * skala);
  const h = Math.round(img.naturalHeight * skala);
  const padX = (ukuran - w) / 2;
  const padY = (ukuran - h) / 2;
  const kanvas = document.createElement("canvas");
  kanvas.width = kanvas.height = ukuran;
  const ctx = kanvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "rgb(114,114,114)";
  ctx.fillRect(0, 0, ukuran, ukuran);
  ctx.drawImage(img, Math.round(padX), Math.round(padY), w, h);
  const px = ctx.getImageData(0, 0, ukuran, ukuran).data;
  const n = ukuran * ukuran;
  const data = new Float32Array(3 * n);
  for (let i = 0; i < n; i++) {
    data[i] = px[i * 4] / 255;
    data[n + i] = px[i * 4 + 1] / 255;
    data[2 * n + i] = px[i * 4 + 2] / 255;
  }
  return { data, skala, padX, padY };
}

function iou(a: Deteksi, b: Deteksi) {
  const iw = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const ih = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (iw <= 0 || ih <= 0) return 0;
  const irisan = iw * ih;
  return irisan / (a.w * a.h + b.w * b.h - irisan);
}

// output YOLO [1, 4 + kelas, N]: cx, cy, w, h lalu skor per kelas; NMS tanpa melihat kelas
export function dekode(
  out: ArrayLike<number>,
  jumlahKelas: number,
  kelas: Kelas[],
  lebar: number,
  tinggi: number,
  siap: { skala: number; padX: number; padY: number },
): Deteksi[] {
  const n = out.length / (4 + jumlahKelas);
  const kandidat: Deteksi[] = [];
  for (let i = 0; i < n; i++) {
    let k = 0;
    let conf = out[4 * n + i];
    for (let c = 1; c < jumlahKelas; c++) {
      const s = out[(4 + c) * n + i];
      if (s > conf) {
        conf = s;
        k = c;
      }
    }
    if (conf < CONF_MIN) continue;
    const cx = (out[i] - siap.padX) / siap.skala;
    const cy = (out[n + i] - siap.padY) / siap.skala;
    const w = out[2 * n + i] / siap.skala;
    const h = out[3 * n + i] / siap.skala;
    const x = Math.max(0, cx - w / 2);
    const y = Math.max(0, cy - h / 2);
    const x2 = Math.min(lebar, cx + w / 2);
    const y2 = Math.min(tinggi, cy + h / 2);
    if (x2 - x < 2 || y2 - y < 2) continue;
    kandidat.push({ id: 0, kelas: kelas[k], conf, x, y, w: x2 - x, h: y2 - y });
  }
  kandidat.sort((a, b) => b.conf - a.conf);
  const hasil: Deteksi[] = [];
  for (const d of kandidat) {
    if (hasil.every((p) => iou(p, d) < IOU_NMS)) hasil.push({ ...d, id: hasil.length });
  }
  return hasil;
}

export async function deteksiFoto(model: Model, img: HTMLImageElement): Promise<Deteksi[]> {
  const siap = siapkanGambar(img, model.ukuran);
  const masuk = new model.ort.Tensor("float32", siap.data, [1, 3, model.ukuran, model.ukuran]);
  const keluar = await model.sesi.run({ [model.sesi.inputNames[0]]: masuk });
  const tensor = keluar[model.sesi.outputNames[0]];
  return dekode(tensor.data as Float32Array, tensor.dims[1] - 4, model.kelas, img.naturalWidth, img.naturalHeight, siap);
}

// cek cepat di gambar kecil: terlalu gelap, atau hampir tanpa tepi (blur)
export function cekKualitas(img: HTMLImageElement): "gelap" | "blur" | null {
  const sisi = 160;
  const s = Math.min(sisi / img.naturalWidth, sisi / img.naturalHeight, 1);
  const w = Math.max(3, Math.round(img.naturalWidth * s));
  const h = Math.max(3, Math.round(img.naturalHeight * s));
  const kanvas = document.createElement("canvas");
  kanvas.width = w;
  kanvas.height = h;
  const ctx = kanvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);
  const px = ctx.getImageData(0, 0, w, h).data;
  const abu = new Float32Array(w * h);
  let total = 0;
  for (let i = 0; i < w * h; i++) {
    abu[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
    total += abu[i];
  }
  if (total / (w * h) < 45) return "gelap";
  // varians laplacian, batas 15 masih perlu dituning dengan foto asli
  let jumlah = 0;
  let kuadrat = 0;
  let cacah = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const lap = abu[i - 1] + abu[i + 1] + abu[i - w] + abu[i + w] - 4 * abu[i];
      jumlah += lap;
      kuadrat += lap * lap;
      cacah++;
    }
  }
  const rata = jumlah / cacah;
  return kuadrat / cacah - rata * rata < 15 ? "blur" : null;
}
