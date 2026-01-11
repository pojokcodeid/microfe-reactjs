# Micro Frontend React + Vite Guide

Proyek ini adalah contoh implementasi **Micro Frontend (MFE)** menggunakan **React JS**, **Vite**, dan plugin **Module Federation**.

## Arsitektur
Proyek ini terdiri dari dua bagian utama:
1.  **Host App (Consumer)**: Aplikasi utama yang mengonsumsi komponen dari remote. Berjalan di port `5001`.
2.  **Remote App (Exposer)**: Aplikasi yang menyediakan (expose) komponen (dalam hal ini `Navbar`) untuk digunakan oleh aplikasi lain. Berjalan di port `5002`.

---

## Langkah-Langkah Pembuatan (Setup dari Nol)

### 1. Inisialisasi Project
Buat folder utama dan inisialisasi dua aplikasi Vite:
```bash
mkdir micro-frontend-project
cd micro-frontend-project

# Membuat Host App
npx create-vite@latest host --template react

# Membuat Remote App
npx create-vite@latest remote --template react
```

### 2. Install Dependency
Masuk ke masing-masing folder dan install plugin federasi:
```bash
# Di folder host
cd host
npm install
npm install @originjs/vite-plugin-federation --save-dev

# Di folder remote
cd ../remote
npm install
npm install @originjs/vite-plugin-federation --save-dev
```

### 3. Konfigurasi Remote App (`remote/vite.config.js`)
Konfigurasikan remote untuk mengekspos komponen:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'remote_app',
      filename: 'remoteEntry.js',
      exposes: {
        './Navbar': './src/components/Navbar.jsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
  },
  preview: {
    port: 5002,
  }
})
```

### 4. Konfigurasi Host App (`host/vite.config.js`)
Konfigurasikan host untuk mengambil komponen dari remote:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host_app',
      remotes: {
        remoteApp: 'http://localhost:5002/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  preview: {
    port: 5001,
  }
})
```

### 5. Penggunaan Komponen Remote di Host
Gunakan `React.lazy` untuk mengimpor komponen secara dinamis:
```javascript
import React, { Suspense } from 'react'
const RemoteNavbar = React.lazy(() => import('remoteApp/Navbar'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RemoteNavbar />
    </Suspense>
  )
}
```

---

## Cara Menjalankan Proyek

Karena Module Federation di Vite bekerja paling stabil dengan hasil build, gunakan langkah berikut:

### 1. Jalankan Remote (Port 5002)
```bash
cd remote
npm run build
npm run preview
```

### 2. Jalankan Host (Port 5001)
Buka terminal baru:
```bash
cd host
npm run build
npm run preview
```

Akses aplikasi di: [http://localhost:5001](http://localhost:5001)

---

## Fitur Desain
- **Glassmorphism UI**: Navbar dan kartu menggunakan efek blur transparan.
- **Premium Aesthetics**: Menggunakan font Inter dan gradient warna modern.
- **Responsive**: Layout yang menyesuaikan ukuran layar.
