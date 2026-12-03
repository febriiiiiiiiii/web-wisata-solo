# Wisata Solo

Website wisata Kota Surakarta (Solo), dibuat dengan React (frontend), FastAPI (backend), dan MongoDB. Dilengkapi chatbot pemandu wisata berbasis Claude.

## Persyaratan

- Node.js versi LTS (18 atau 20) dan Yarn
- Python 3.10 atau lebih baru
- MongoDB (lokal atau MongoDB Atlas)
- API key Anthropic (untuk chatbot): https://console.anthropic.com

## Menjalankan frontend

```bash
cd frontend
copy .env.example .env
yarn install
yarn start
```

Buka http://localhost:3000. Di macOS/Linux, ganti `copy` dengan `cp`.

## Menjalankan backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Buka file `backend/.env` lalu isi nilainya:

| Variabel | Keterangan |
|---|---|
| `MONGO_URL` | Alamat MongoDB, contoh `mongodb://localhost:27017` |
| `DB_NAME` | Nama database, contoh `wisata_solo` |
| `ANTHROPIC_API_KEY` | API key Anthropic untuk chatbot |
| `ANTHROPIC_MODEL` | (opsional) model yang dipakai chatbot |
| `CORS_ORIGINS` | Alamat frontend, contoh `http://localhost:3000` |

Lalu jalankan:

```bash
uvicorn server:app --reload --port 8001
```

Di macOS/Linux, aktifkan venv dengan `source venv/bin/activate`.

## Catatan

- Frontend bisa dijalankan tanpa backend, tetapi fitur chatbot membutuhkan backend, MongoDB, dan API key.
- Jangan pernah meng-commit file `.env`. Gunakan `.env.example` sebagai contoh.
- Fitur pembayaran pada website hanya simulasi.