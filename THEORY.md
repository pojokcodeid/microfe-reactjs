# Landasan Teori: Micro Frontend (MFE)

Akses dokumen ini untuk memahami konsep dasar di balik arsitektur yang kita gunakan dalam proyek ini.

## Apa itu Micro Frontend?

**Micro Frontend** adalah pola arsitektur di mana antarmuka pengguna (UI) sebuah aplikasi besar dipecah menjadi bagian-bagian yang lebih kecil, independen, dan dapat dikelola secara terpisah. Konsep ini mirip dengan **Microservices** di sisi backend, tetapi diterapkan pada lapisan frontend.

Setiap bagian (micro frontend) dapat dimiliki oleh tim yang berbeda, menggunakan teknologi yang berbeda (meskipun dalam proyek ini kita konsisten menggunakan React), dan dideploy secara independen tanpa harus melakukan deploy ulang seluruh aplikasi.

## Mengapa Menggunakan Micro Frontend?

1.  **Independent Deployment**: Setiap tim dapat merilis fitur baru tanpa menunggu tim lain.
2.  **Scalability**: Memudahkan pengerjaan aplikasi besar oleh banyak pengembang/tim secara paralel.
3.  **Technology Agnostic**: Memungkinkan migrasi teknologi secara bertahap (misal: satu bagian menggunakan React, bagian lain menggunakan Vue).
4.  **Fault Isolation**: Jika satu micro frontend mengalami error, bagian lain dari aplikasi tetap dapat berjalan.

## Konsep Utama dalam Micro Frontend

### 1. Host (Container/Shell)
Aplikasi utama yang bertindak sebagai "wadah". Tugasnya adalah memuat (mounting) berbagai micro frontend dan mengatur navigasi serta autentikasi global.

### 2. Remote (Micro App)
Aplikasi independen yang "mengekspos" (exposing) fungsionalitas, komponen, atau halaman tertentu agar bisa digunakan oleh Host.

### 3. Module Federation
Ini adalah teknik yang diperkenalkan oleh Webpack 5 (dan diadaptasi oleh Vite melalui plugin) yang memungkinkan aplikasi JavaScript untuk memuat modul dari aplikasi lain secara dinamis di runtime (saat aplikasi berjalan).

**Cara kerja Module Federation di Vite:**
- **Exposes**: Remote menentukan file/komponen mana yang bisa "diintip" oleh aplikasi lain.
- **Remotes**: Host menentukan dari mana (URL mana) aplikasi tersebut harus mengambil modul remote.
- **Shared**: Daftar library (seperti `react` atau `react-dom`) yang tidak perlu diunduh dua kali jika kedua aplikasi menggunakannya.

## Strategi Komposisi

Ada tiga cara umum untuk menggabungkan micro frontends:
- **Build-time integration**: Digabungkan saat proses build (seperti package NPM). Kurang fleksibel karena butuh build ulang untuk setiap perubahan.
- **Server-side integration**: Server memutuskan micro frontend mana yang dimuat (misal: menggunakan SSI atau Edge Side Includes).
- **Runtime integration**: (Metode yang kita gunakan) Modul dimuat langsung di browser saat pengguna mengakses aplikasi. Ini memberikan fleksibilitas tertinggi.

## Tantangan dalam Micro Frontend
Meskipun powerful, arsitektur ini memiliki tantangan tersendiri:
- **Payload Size**: Risiko mengunduh library yang sama berkali-kali (diatasi dengan fitur `shared`).
- **CSS Isolation**: Risiko gaya (style) dari satu MFE bertabrakan dengan MFE lain.
- **Complexity**: Memerlukan infrastruktur CI/CD dan koordinasi yang lebih matang.
