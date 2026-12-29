# Setup Supabase dan notifikasi

## Supabase Auth dan koleksi

1. Buat project Supabase dan aktifkan provider **Email** pada pengaturan Authentication.
2. Buka **SQL Editor** dan jalankan seluruh isi `schema.sql`. Jalankan ulang file ini setelah perubahan schema; perintahnya mempertahankan data koleksi yang sudah ada dan menambahkan ID idempotensi untuk sinkronisasi antrean.
3. Buat `.env.local` di root proyek:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://PROJECT_REF.supabase.co
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

4. Restart server Expo, lalu daftar atau masuk memakai akun email.

Koleksi terikat ke akun yang sedang masuk. RLS membatasi baca dan tulis ke data milik akun tersebut. Publishable key memang digunakan di aplikasi; jangan menaruh Supabase secret key di aplikasi.

Antrean hasil pull yang belum berhasil dikirim ke Supabase disimpan lokal per akun. Setelah aplikasi terbuka lagi, antrean dicoba sinkronkan ulang. Setiap hasil memiliki ID unik agar percobaan ulang tidak menggandakan item.

## Notifikasi

1. `app.json` menunjuk ke `google-services.json` untuk menginisialisasi Firebase Messaging di Android. File ini harus tersedia saat EAS membangun APK.
2. Untuk mengirim push lewat Expo, buat service account key FCM V1 di Firebase lalu simpan di **EAS Credentials → Android → Google Service Account**. Jangan commit atau membagikan service account private key.
3. Pasang development build di perangkat fisik, masuk ke akun, lalu gunakan **Daftarkan Token Push** dan **Kirim Push Uji** dari halaman Akun.
4. Pengingat pull harian adalah notifikasi lokal pukul 20.00 waktu perangkat dan dapat dinyalakan atau dimatikan dari halaman Akun.

Remote push Android tidak tersedia di Expo Go. Perubahan konfigurasi Firebase native memerlukan build APK baru; perubahan kredensial FCM V1 di EAS tidak memerlukan build ulang.
