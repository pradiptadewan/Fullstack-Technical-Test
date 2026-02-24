# Fullstack AI Todo App (React + NestJS + PostgreSQL)

Aplikasi Todo List Fullstack yang dilengkapi dengan integrasi AI untuk memberikan rekomendasi solusi atas kendala tugas.

## Teknologi & Keputusan Teknis (Technical Decisions)

Berikut adalah 3 keputusan teknis utama dalam pengembangan proyek ini:

1.  **NestJS & TypeORM**: Saya memilih NestJS karena struktur modularnya (Dependency Injection) yang sangat rapi dan *scalable* untuk enterprise. TypeORM dipilih karena integrasinya yang kuat dengan NestJS dan kemudahan penggunaan Repository Pattern.
2.  **React Query (TanStack Query)**: Di sisi frontend, saya menggunakan React Query daripada `useEffect` manual. Ini menangani *caching*, *loading states*, dan *refetching* data secara otomatis, membuat UI terasa jauh lebih responsif dan kode lebih bersih.
3.  **Modular Architecture**: Baik di Backend (Modules) maupun Frontend (Components), struktur folder dipisahkan berdasarkan fitur (`todos`), bukan berdasarkan tipe file. Ini memudahkan maintenance jangka panjang.

## Prasyarat

* Node.js v18 atau v20 (LTS)
* PostgreSQL (Local atau Docker)
* NPM / Yarn

## Panduan Instalasi & Menjalankan (Manual)

### 1. Setup Database
Pastikan PostgreSQL sudah berjalan. Buat database baru bernama `todos_db`.
* Jika menggunakan pgAdmin: Klik kanan Databases -> Create -> Database -> beri nama `todos_db`.

### 2. Setup Backend
```bash
cd backend
npm install

cp .env.example .env 