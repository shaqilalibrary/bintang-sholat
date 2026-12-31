# Bintang Sholat by Shaqila Library

Aplikasi pengingat sholat, hafalan Juz 30, kesepakatan puasa, dan rutinitas keluarga **100% offline-first** (PWA untuk GitHub Pages & siap konversi ke APK Android via Capacitor).

## Fitur Utama
- **100% Offline-First:** Tanpa backend, tanpa akun online, tanpa tracker/analytics, font & aset tersimpan lokal.
- **Desain Signature Edition 4.0:** Obsidian Navy + Champagne Gold (serta opsi Mode Terang Ivory), tipografi `Lora` & `Plus Jakarta Sans`, ikon garis `1.6px`, navigasi kapsul melayang.
- **Jadwal Sholat Kemenag RI Lokal:** Subuh 20°, Isya 18°, Ashar Syafi'i, ihtiyat 2 menit, Imsak = Subuh − 10 menit, 44+ kota Indonesia (WIB/WITA/WIT) + GPS + koordinat manual.
- **Alur Absensi Jujur & Laporan WhatsApp:** Konfirmasi kejujuran, 2 status terpisah (status waktu ibadah & status konfirmasi WA dengan jeda 3 detik), pencegahan absensi ganda di level IndexedDB.
- **Dasbor Orang Tua Terkunci PIN (PBKDF2-SHA-256):**
  - Konsistensi 7 hari & verifikasi catatan anak
  - Hafalan Juz 30 (37 surat searchable) + setoran rekaman suara lokal (otomatis terhapus setelah dinilai)
  - Pesan Apresiasi, Tantangan Ibadah, & Kesepakatan Puasa dengan **Hadiah Rahasia** + selebrasi confetti
  - Kalender Sholat & Puasa (Des 2026 – Des 2036) + hari terlarang puasa otomatis dilewati
  - Mode Haid/Uzur (netral "Mode Istirahat" di layar umum, tidak pernah masuk WhatsApp otomatis)
  - Backup & Restore JSON dengan enkripsi **AES-GCM** (wajib jika memuat data Uzur)

## Keterbatasan Jujur Versi PWA
Pencatatan, jadwal, hafalan, kalender, dan laporan berjalan 100% offline. Pengingat suara di PWA hanya andal saat aplikasi aktif (tersedia ekspor kalender `.ics` sebagai cadangan); alarm latar belakang penuh hadir pada versi APK Android (Capacitor).
