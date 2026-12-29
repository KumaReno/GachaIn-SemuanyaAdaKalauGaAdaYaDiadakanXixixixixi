# Gacha Verse

Gacha Verse adalah aplikasi simulasi gacha dengan banner Cat, Gokil, dan Food. Aplikasi dibuat memakai Expo, React Native, TypeScript, Supabase, dan Expo Notifications.

## Fitur

- Pull 1x atau 10x dengan animasi dan peluang rarity SSR, SR, dan R.
- Riwayat pull selama sesi banner dan daftar SSR yang didapat.
- Koleksi permanen yang disimpan per akun Supabase.
- Login dan pendaftaran akun email.
- Foto profil sementara melalui kamera perangkat.
- Pengingat pull harian lokal dan push notification uji.

## Menjalankan aplikasi

Pasang dependensi dan jalankan server Expo dari folder proyek:

```bash
npm install
npx expo start
```

Konfigurasi Supabase dan notifikasi dijelaskan di [supabase/setup.md](supabase/setup.md). Android remote push perlu development build yang sudah dikonfigurasi Firebase; Expo Go tidak mendukung remote push di Android.

## Membuat APK Android

Profile `preview` menghasilkan APK internal yang bisa dipasang langsung di perangkat:

```bash
npx eas-cli@latest build --platform android --profile preview
```

Build selesai dan tautan unduhan tersedia di terminal serta dashboard Expo.
