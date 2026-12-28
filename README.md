# EggCheck

Cek kualitas satu tray telur cukup dengan satu foto. Deteksi telur normal, retak, dan kotor langsung di browser.

**EggCheck** membantu peternak dan pedagang telur mengecek satu tray sekaligus, cukup dari satu foto HP. Setiap telur ditandai otomatis sebagai **normal**, **retak**, atau **kotor**, lengkap dengan jumlah dan persentase telur yang layak jual. Deteksinya memakai YOLO11 dan berjalan langsung di browser, tanpa perlu install aplikasi atau server.

Demo: https://eggcheck-yolo11.vercel.app

## Struktur

```
training/eggcheck_training.ipynb   siapkan data, training, evaluasi, export model (Google Colab)
training/requirements.txt          library yang dipakai notebook
hasil/                             hasil training baseline: laporan dan grafik
hasil_bersih/                      hasil eksperimen data bersih: laporan dan grafik
web/                               web app Next.js, model jalan di browser
```

## Training

1. Buka `training/eggcheck_training.ipynb` di Google Colab (File > Open notebook > GitHub).
2. Runtime > Change runtime type > **T4 GPU**.
3. Secrets (ikon kunci di sidebar kiri): tambahkan `ROBOFLOW_API_KEY` dari Roboflow (Settings > API Keys).
4. Di sel konfigurasi, pilih `RUN`: `"baseline"` (semua data) atau `"bersih"` (tanpa foto cangkang pecah).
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
