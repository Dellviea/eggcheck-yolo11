# EggCheck

Cek kualitas satu tray telur cukup dengan satu foto. Deteksi telur normal, retak, dan kotor langsung di browser.

**EggCheck** membantu distributor telur mengecek banyak tray dengan cepat, cukup dari satu foto HP per tray. Setiap telur ditandai otomatis sebagai **normal**, **retak**, atau **kotor**, lengkap dengan jumlah dan persentase telur yang layak jual. Deteksinya memakai YOLO11 dan berjalan langsung di browser, tanpa perlu install aplikasi atau server.

Demo: https://eggcheck-yolo11.vercel.app

## Fitur

- Deteksi telur normal, retak, dan kotor langsung di browser, tanpa server.
- Ringkasan total telur dan persentase yang layak.
- Posisi tiap telur di tray (baris dan kolom).
- Unduh gambar hasil deteksi.
- Unduh data JSON (untuk diteruskan ke mesin sortir) dan CSV (untuk dibuka di Excel).

Contoh isi JSON (dipersingkat). `status` bernilai `layak` untuk normal dan `cek` untuk retak atau kotor, koordinat dalam piksel foto asli:

```json
{ "waktu": "2026-12-29T13:46:17Z", "total": 8, "normal": 1, "retak": 0, "kotor": 7, "layak_persen": 13, "telur": [
  { "baris": 1, "kolom": 1, "kelas": "kotor", "status": "cek", "keyakinan": 0.79, "kotak": { "x": 29, "y": 12, "lebar": 295, "tinggi": 250 } },
  ... ] }
```

## Struktur

```
training/eggcheck_training.ipynb   siapkan data, training, evaluasi, export model (Google Colab)
training/requirements.txt          library yang dipakai notebook
hasil/                             hasil training baseline: laporan dan grafik
hasil_bersih/                      hasil eksperimen data bersih: laporan dan grafik
hasil_yolov8n/                     hasil eksperimen YOLOv8n: laporan
web/                               web app Next.js, model jalan di browser
```

## Training

1. Buka `training/eggcheck_training.ipynb` di Google Colab (File > Open notebook > GitHub).
2. Runtime > Change runtime type > **T4 GPU**.
3. Secrets (ikon kunci di sidebar kiri): tambahkan `ROBOFLOW_API_KEY` dari Roboflow (Settings > API Keys).
4. Di sel konfigurasi, pilih `RUN`: `"baseline"` (semua data), `"bersih"` (tanpa foto cangkang pecah), `"yolov8n"` (model YOLOv8n, data sama), atau `"imgsz960"` (YOLO11n, gambar 960).
5. Runtime > Run all. Di akhir, `hasil_<RUN>.zip` otomatis terunduh.

Isi zip:

- `reports/` statistik data, metrik test, akurasi hitung per foto
- `export/eggcheck.onnx` dan `export/meta.json` → disalin ke `web/public/models/`
- `export/best.pt` model hasil training (tidak ikut repo)

Hasil di test publik (314 foto):

| Precision | Recall | mAP50 | mAP50-95 |
| --- | --- | --- | --- |
| 93,9% | 94,3% | 97,3% | 95,6% |

Model `bersih` (foto cangkang pecah dibuang dari data latih) di test yang sama: mAP50 91,9%, recall retak 79,8%. Lebih rendah karena test masih berisi foto cangkang pecah, jadi web memakai model baseline. Detailnya di `hasil_bersih/`.

## Eksperimen

Hasil di test publik (314 foto):

| Eksperimen | Precision | Recall | mAP50 | mAP50-95 | Recall retak | Hitungan tepat |
| --- | --- | --- | --- | --- | --- | --- |
| 1. YOLO11n, semua data (dipakai di web) | 93,9% | 94,3% | 97,3% | 95,6% | 92,0% | 81,2% |
| 2. YOLO11n, data bersih | 90,8% | 88,1% | 91,9% | 90,4% | 79,8% | 69,1% |
| 3. YOLOv8n, semua data | 95,0% | 93,8% | 96,9% | 94,8% | 93,8% | 82,8% |

Web tetap YOLO11n karena mAP tertinggi dan file lebih kecil (10,2 MB vs 12,1 MB); YOLOv8n lebih baik di retak dan hitungan. Detailnya di `hasil/`, `hasil_bersih/`, dan `hasil_yolov8n/`.

## Menjalankan web

Butuh Node.js 20 atau lebih baru.

```
cd web
npm install
npm run dev
```

Buka http://localhost:3000. Saat `npm run dev` atau `npm run build`, file wasm ONNX Runtime otomatis disalin ke `web/public/ort/`.

Deploy ke Vercel: import repo ini, lalu isi **Root Directory** dengan `web`. Pengaturan lain biarkan bawaan.

## Dataset

Gabungan dua dataset publik, split bawaan Roboflow dipertahankan (train sudah berisi salinan augmentasi, jadi tidak di-split ulang).

| Split | Gambar | normal | retak | kotor |
| --- | --- | --- | --- | --- |
| train | 7.078 | 10.869 | 10.178 | 9.200 |
| valid | 455 | 568 | 483 | 438 |
| test | 314 | 310 | 400 | 322 |

Pemetaan kelas:

- egg-egg v34: `good` jadi normal, `demage` jadi retak, `dirty` jadi kotor.
- Egg v3: `normaleggs` jadi normal, `crackeggs` jadi retak, `dirtyeggs` jadi kotor. Kelas `CalciumCoatedeggs`, `Discoloredeggs`, dan `SoftshellEgg` dibuang.

Pembersihan: kelas tak terpakai dibuang (481 kotak, 477 gambar tanpa kelas terpakai) dan 12 foto dobel antar dataset dibuang lewat perceptual hash. Statistik lengkap ada di `hasil/reports/data_stats.md`.

Catatan label: kelas `retak` bercampur dengan foto cangkang pecah (`egg6_damaged_*`), jadi di sini `retak` berarti telur rusak (retak atau pecah). Percobaan membuang foto itu ada di `hasil_bersih/`.

## Sumber dan lisensi

| Komponen | Sumber | Lisensi |
| --- | --- | --- |
| Dataset egg-egg v34 | [Roboflow Universe](https://universe.roboflow.com/new-workspace-ltyar/egg-egg-1hseh) | CC BY 4.0 |
| Dataset Egg v3 | [Roboflow Universe](https://universe.roboflow.com/egg-rrh5x/egg-4cbmo) | CC BY 4.0 |
| YOLO11 | [Ultralytics](https://github.com/ultralytics/ultralytics) | AGPL-3.0 |
| ONNX Runtime Web | [onnxruntime](https://github.com/microsoft/onnxruntime) | MIT |
| Next.js, React, Tailwind CSS | [Next.js](https://github.com/vercel/next.js), [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | MIT |
| Foto contoh di halaman Evaluasi | [Pexels](https://www.pexels.com) | Lisensi Pexels (bebas dipakai) |
