# Supabase Free - Media Library

Media Library menggunakan Supabase Storage pada paket Free. Tidak memerlukan server Python atau database sendiri.

## 1. Buat project Supabase

1. Buka https://supabase.com/dashboard dan buat project baru.
2. Pilih paket **Free**.
3. Buka **Project Settings -> API Keys**.
4. Salin **Project URL** dan **Publishable key**.
   - Pada dashboard lama, nama kuncinya adalah **anon public key**.
   - Keduanya dapat digunakan pada frontend.

## 2. Isi konfigurasi

Edit `supabase-config.js`:

```javascript
window.SUPABASE_CONFIG = {
  url: 'https://PROJECT-ID.supabase.co',
  anonKey: 'PUBLISHABLE-OR-ANON-PUBLIC-KEY',
  bucket: 'media-library'
};
```

Gunakan **Publishable key** atau **anon public key**, bukan `service_role key`/Secret key.

## 3. Buat bucket dan policy

1. Buka **SQL Editor** pada dashboard Supabase.
2. Jalankan seluruh isi `supabase-storage.sql`.

SQL tersebut membuat bucket publik `media-library`, mengizinkan pengunjung anonim melihat foto, dan mengizinkan pengunjung anonim mengunggah ke folder `public`.

## 4. Jalankan halaman

GitHub Pages atau hosting statis dapat langsung membuka `Ruzz.html`. Tidak ada server Python yang perlu dijalankan.

## Batas

- Format: JPEG, PNG, GIF, atau WEBP.
- Ukuran maksimum frontend: 5 MB.
- Maksimum daftar foto: 100 file.
- Paket Free Supabase menyediakan 1 GB file storage dan 5 GB egress.
