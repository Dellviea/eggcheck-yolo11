# EggCheck

Web app untuk ngecek telur satu tray sekaligus. Foto pakai HP, nanti kelihatan berapa telur yang normal, retak, dan kotor.
Dibuat untuk tugas akhir Computer Vision.

## Struktur

```
training/eggcheck_training.ipynb   siapkan data, training, evaluasi, export model (Google Colab)
training/requirements.txt          library yang dipakai notebook
web/                               web app Next.js, model jalan di browser (menyusul)
```

## Training

1. Buka `training/eggcheck_training.ipynb` di Google Colab (File > Open notebook > GitHub).
2. Runtime > Change runtime type > **T4 GPU**.
3. Secrets (ikon kunci di sidebar kiri): tambahkan `ROBOFLOW_API_KEY` dari Roboflow (Settings > API Keys).
4. Runtime > Run all. Di akhir, `hasil.zip` otomatis terunduh.

Isi `hasil.zip`:

- `reports/` statistik data, metrik test, akurasi hitung per foto
- `export/eggcheck.onnx` dan `export/meta.json` → disalin ke `web/public/models/`
- `export/best.pt` model hasil training

## Sumber dan lisensi

| Komponen | Sumber | Lisensi |
| --- | --- | --- |
| Dataset egg-egg v34 | [Roboflow Universe](https://universe.roboflow.com/new-workspace-ltyar/egg-egg-1hseh) | CC BY 4.0 |
| Dataset Egg v3 | [Roboflow Universe](https://universe.roboflow.com/egg-rrh5x/egg-4cbmo) | CC BY 4.0 |
| YOLO11 | [Ultralytics](https://github.com/ultralytics/ultralytics) | AGPL-3.0 |
