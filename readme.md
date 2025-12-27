# 📝 ToDo-App

Aplikasi To-Do List sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini memungkinkan pengguna untuk mengelola daftar tugas harian dengan fitur tambah, hapus, dan tandai tugas selesai.

## 📱 Preview

Aplikasi ini terdiri dari:
- **Splash Screen** - Tampilan pembuka dengan tema crimson
- **Home Screen** - Halaman utama untuk mengelola daftar tugas

## ✨ Fitur

- ✅ Menambahkan tugas baru
- ✅ Menandai tugas sebagai selesai (dengan efek strikethrough)
- ✅ Menghapus tugas dengan gesture swipe
- ✅ Modal konfirmasi sebelum menghapus tugas
- ✅ Navigasi antar halaman dengan animasi

## 🛠️ Teknologi yang Digunakan

| Teknologi | Versi |
|-----------|-------|
| React | 19.1.0 |
| React Native | 0.81.4 |
| Expo | ~54.0.10 |
| React Navigation (Native) | ^7.1.17 |
| React Navigation (Native Stack) | ^7.3.26 |
| React Native Swipe List View | ^3.2.9 |
| React Native Community Checkbox | ^0.5.20 |

## 📁 Struktur Direktori

```
ToDo-App/
├── App.js                    # Entry point utama aplikasi
├── index.js                  # Registrasi aplikasi
├── package.json              # Konfigurasi dependencies
├── app.json                  # Konfigurasi Expo
├── assets/                   # Aset gambar (icon, splash)
├── src/
│   ├── component/
│   │   └── ToDoList.js       # Komponen daftar tugas dengan swipe-to-delete
│   └── tab/
│       ├── Home.js           # Halaman utama
│       └── SplashScreen.js   # Halaman splash screen
└── android/                  # Konfigurasi native Android
```

## 🚀 Cara Menjalankan

### Prasyarat

Pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/) (versi LTS)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Android Studio](https://developer.android.com/studio) (untuk emulator Android) atau perangkat fisik

### Instalasi

1. Clone repository ini:
   ```bash
   git clone <repository-url>
   cd ToDo-App
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Jalankan aplikasi:
   ```bash
   # Menggunakan Expo
   npm start

   # Langsung ke Android
   npm run android

   # Langsung ke iOS
   npm run ios

   # Langsung ke Web
   npm run web
   ```

## 📖 Penggunaan

1. **Menambah Tugas Baru**
   - Tekan tombol `+` (floating action button) di pojok kanan bawah
   - Masukkan nama tugas pada modal yang muncul
   - Tekan "Oke" untuk menyimpan

2. **Menandai Tugas Selesai**
   - Centang checkbox di sebelah kiri tugas
   - Teks tugas akan memiliki efek strikethrough

3. **Menghapus Tugas**
   - Swipe tugas ke kiri
   - Tekan tombol "Hapus" yang muncul
   - Konfirmasi penghapusan pada modal

## 🎨 Tema Warna

Aplikasi menggunakan skema warna:
- **Primary**: Crimson (`#DC143C`)
- **Background**: White (`#FFFFFF`)
- **Text Secondary**: `#7c7878ff`
- **Danger**: `#c22727ff`

## 📄 Lisensi

Proyek ini dilisensikan di bawah lisensi **0BSD**.
