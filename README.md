# Anime Watchlist Manager - Mini Project 2 (Back End)

Pengembangan Mini Project 1 menjadi aplikasi **Client-Server**: REST API dengan **Express.js**, basis data **MySQL**, dan **Prisma ORM**. Frontend Week 1 membaca dan menyimpan data secara persisten lewat `fetch()` dan `async/await`.

## Teknologi
Node.js (ES Modules), Express.js, MySQL, Prisma ORM, cors, dotenv, HTML/CSS/Vanilla JS.

## Desain Database (relasi 1-to-Many)

```
Genre (1) ────< (N) Anime
```

| Model | Kolom |
|-------|-------|
| `Genre` | `id`, `name` (unik), `createdAt`, `updatedAt` |
| `Anime` | `id`, `title`, `episodes`, `status` (enum), `genreId` (FK), `createdAt`, `updatedAt` |

- `status`: `Plan to Watch`, `Watching`, `Completed`, `Dropped`.
- Menghapus genre yang masih memiliki anime ditolak (`onDelete: Restrict`, respons 409).

## Struktur Folder

```
TPM_BE_MiniProject2_AndreKurnia_B30/
├── prisma/            schema.prisma, migrations/, seed.js
├── src/
│   ├── config/        app.config.js
│   ├── controllers/   genreController.js, animeController.js
│   ├── routes/        index.js, genreRoutes.js, animeRoutes.js
│   ├── middlewares/   errorHandler.js, validator.js
│   └── utils/         prismaClient.js, response.js
├── frontend/          UI Week 1 yang terhubung ke API
├── app.js             konfigurasi Express (CORS, JSON, router, error handler)
├── server.js          menjalankan server
├── postman_collection.json
├── .env.example
└── package.json
```

## Cara Menjalankan

1. Prasyarat: Node.js 18+ dan MySQL (XAMPP) berjalan.
2. `npm install`
3. Salin `.env.example` menjadi `.env`, sesuaikan `DATABASE_URL`.
4. `npx prisma migrate dev` (membuat database dan tabel).
5. `npm run db:seed` (5 genre dan 25 anime).
6. `npm run dev` (API di `http://localhost:3000/api`).
7. Buka `frontend/index.html` dengan Live Server (port 5500). Alamat API diatur di `frontend/src/api/animeApi.js`.

## Endpoint REST API

Format respons: `{ "success": true|false, "message": "...", "data": ... }`.

### Animes - `/api/animes`

| Method | Path | Keterangan | Status sukses |
|--------|------|------------|---------------|
| GET | `/api/animes` | Semua anime + relasi genre (filter: `?genreId=`, `?status=`, `?search=`) | 200 |
| GET | `/api/animes/:id` | Detail anime | 200 |
| POST | `/api/animes` | Tambah anime | 201 |
| PUT | `/api/animes/:id` | Ubah seluruh field | 200 |
| PATCH | `/api/animes/:id` | Ubah sebagian field | 200 |
| DELETE | `/api/animes/:id` | Hapus anime | 204 |

Contoh body POST/PUT:
```json
{ "title": "One Piece", "episodes": 1100, "status": "Watching", "genreId": 2 }
```

### Genres - `/api/genres`

| Method | Path | Keterangan | Status sukses |
|--------|------|------------|---------------|
| GET | `/api/genres` | Semua genre + jumlah anime | 200 |
| GET | `/api/genres/:id` | Detail genre + anime-nya | 200 |
| POST | `/api/genres` | Tambah genre | 201 |
| PUT / PATCH | `/api/genres/:id` | Ubah genre | 200 |
| DELETE | `/api/genres/:id` | Hapus genre (ditolak jika masih punya anime) | 204 |

### Kode status error

| Kode | Penyebab |
|------|----------|
| 400 | Input tidak valid, ID bukan angka, JSON rusak, `genreId` tidak ada |
| 404 | Data atau rute tidak ditemukan |
| 409 | Data duplikat, atau genre masih dipakai anime |
| 500 | Kesalahan server tak terduga |

Semua error ditangani middleware global (`src/middlewares/errorHandler.js`), termasuk kode error Prisma `P2002`, `P2003`, dan `P2025`.

## Pengujian API

Import `postman_collection.json` ke Postman. Collection berisi skenario positif `[+]` dan negatif `[-]` beserta test otomatis untuk status code. Jalankan berurutan (folder Genres lalu Animes) pada database yang baru di-seed.

## Perubahan dari Mini Project 1

- Array sementara diganti pemanggilan REST API (`fetch` dan `async/await`).
- Genre menjadi data di database; dropdown diisi dari API.
- Indikator loading, pesan error, dan tombol **Coba Lagi** saat server tidak dapat dihubungi.
- Perbaikan bug: submit ganda, keadaan edit tidak ter-reset setelah item dihapus, dan form ter-reset ketika penyimpanan gagal.
- Tambahan: tombol **Batal Edit**.