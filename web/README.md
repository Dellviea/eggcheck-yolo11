# EggCheck web

Web app Next.js + Tailwind. Deteksi jalan di browser (ONNX Runtime Web), tanpa backend.

## Jalankan

```
npm install
npm run dev
```

Buka http://localhost:3000.

## Struktur

```
app/page.tsx        halaman utama (deteksi)
app/tray.tsx        foto, kartu angka, tombol, slider, pesan error
app/deteksi.ts      muat model, letterbox, decode output, NMS
app/kelas.ts        nama dan warna kelas
app/dataset, evaluasi, tentang   halaman info
public/models/      eggcheck.onnx dan meta.json
scripts/salin-ort.mjs   salin file wasm ke public/ort/ (otomatis saat dev dan build)
```
