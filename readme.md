# 📝 To-Do List App

Aplikasi manajemen tugas sederhana yang dibangun menggunakan **React Native** dengan **Expo**. Aplikasi ini memungkinkan pengguna untuk membuat, menandai selesai, dan menghapus tugas dengan antarmuka yang intuitif.

---

## ✨ Fitur Utama

- **Tambah Tugas** - Membuat tugas baru melalui modal input
- **Tandai Selesai** - Menandai tugas sebagai selesai dengan checkbox
- **Hapus Tugas** - Menghapus tugas dengan gesture swipe ke kiri
- **Penyimpanan Lokal** - Data tugas tersimpan secara lokal menggunakan MMKV
- **Splash Screen** - Tampilan awal yang menarik saat aplikasi dibuka

---

## 🛠️ Tech Stack

| Teknologi | Versi | Deskripsi |
|-----------|-------|-----------|
| React Native | 0.81.4 | Framework mobile development |
| Expo | ~54.0.10 | Platform pengembangan React Native |
| React | 19.1.0 | Library UI |
| React Navigation | ^7.1.17 | Navigasi antar layar |
| React Native MMKV | ^4.1.0 | Penyimpanan data lokal |
| React Native Swipe List View | ^3.2.9 | Gesture swipe untuk list |

---

## 📁 Struktur Proyek

```
todo-app/
├── 📂 assets/                    # Asset gambar dan ikon
│   ├── adaptive-icon.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── 📂 src/                       # Source code utama
│   ├── 📂 component/             # Komponen reusable
│   │   └── todolist-component.js # Komponen daftar tugas
│   ├── 📂 tab/                   # Layar/halaman aplikasi
│   │   ├── Home.js               # Halaman utama
│   │   └── SplashScreen.js       # Halaman splash screen
│   └── 📂 util/                  # Fungsi utilitas
│       └── todo-util.js          # Utilitas penyimpanan data
├── App.js                        # Entry point aplikasi
├── index.js                      # Registry komponen
├── app.json                      # Konfigurasi Expo
├── package.json                  # Dependensi proyek
└── readme.md                     # Dokumentasi
```

---

## 🚀 Instalasi & Menjalankan

### Prasyarat

- Node.js (versi terbaru)
- npm atau yarn
- Expo CLI
- Android Studio / Xcode (untuk emulator)

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependensi**
   ```bash
   npm install
   ```

3. **Jalankan aplikasi**
   ```bash
   # Menjalankan dengan Expo
   npm start

   # Menjalankan di Android
   npm run android

   # Menjalankan di iOS
   npm run ios

   # Menjalankan di Web
   npm run web
   ```

---

## 📱 Tampilan Aplikasi

### Layar Utama (Home)
- Header dengan judul "My - TO DO"
- Daftar tugas dengan checkbox
- Tombol floating action button (+) untuk menambah tugas
- Modal untuk input tugas baru

### Interaksi Tugas
- **Checkbox** - Tap untuk menandai tugas selesai/belum selesai
- **Swipe Kiri** - Geser tugas ke kiri untuk menampilkan tombol hapus
- **Modal Konfirmasi** - Konfirmasi sebelum menghapus tugas

---

## 🎨 Tema Warna

| Elemen | Warna |
|--------|-------|
| Primary (Header, FAB) | `crimson` |
| Background | `white` |
| Text Muted | `#7c7878` |
| Delete Button | `#c22727` |

---

## 📄 Komponen Utama

### `App.js`
Entry point aplikasi yang mengatur navigasi menggunakan React Navigation Native Stack.

### `Home.js`
Layar utama yang menampilkan:
- Header aplikasi
- Daftar tugas (TodoList component)
- FAB untuk menambah tugas
- Modal input tugas baru

### `SplashScreen.js`
Layar splash yang ditampilkan selama 1 detik saat aplikasi dibuka sebelum navigasi ke Home.

### `todolist-component.js`
Komponen yang menangani:
- Render daftar tugas dengan SwipeListView
- Checkbox untuk status tugas
- Tombol hapus dengan swipe gesture
- Modal konfirmasi hapus

### `todo-util.js`
Utilitas untuk:
- `storeTasks()` - Menyimpan tugas ke storage lokal
- `getTaskList()` - Mengambil daftar tugas dari storage

---

## 📦 Dependensi

```json
{
  "@react-native-community/checkbox": "^0.5.20",
  "@react-navigation/native": "^7.1.17",
  "@react-navigation/native-stack": "^7.3.26",
  "expo": "~54.0.10",
  "expo-status-bar": "~3.0.8",
  "react": "19.1.0",
  "react-native": "0.81.4",
  "react-native-mmkv": "^4.1.0",
  "react-native-safe-area-context": "~5.6.0",
  "react-native-screens": "~4.16.0",
  "react-native-swipe-list-view": "^3.2.9"
}
```

---

## 📝 Lisensi

Proyek ini dilisensikan di bawah lisensi **0BSD**.

---

## 👤 Kontributor

Dibuat dengan ❤️ menggunakan React Native & Expo
