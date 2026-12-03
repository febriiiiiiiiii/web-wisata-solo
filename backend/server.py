import asyncio
import json
from contextlib import suppress
from fastapi import FastAPI, APIRouter
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, IndexModel
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from datetime import datetime, timezone
from anthropic import AsyncAnthropic

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
anthropic_client = AsyncAnthropic(api_key=os.environ['ANTHROPIC_API_KEY'])
ANTHROPIC_MODEL = os.environ.get('ANTHROPIC_MODEL', 'claude-sonnet-5-5')

INDEXES: dict[str, list[IndexModel]] = {
    "chat_messages": [
        IndexModel([("session_id", ASCENDING), ("created_at", ASCENDING)], name="session_time"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)

app = FastAPI()
api_router = APIRouter(prefix="/api")

SYSTEM_PROMPT = """Kamu adalah "Asisten SOLO", pemandu wisata virtual website SOLO — Spirit of Java (Kota Surakarta).
Nada: hangat, sopan, sedikit puitis, tetapi informatif dan ringkas (maks 4-5 kalimat, boleh bullet singkat).
Jawab dalam bahasa yang sama dengan pengguna (Indonesia atau Inggris). Jangan pakai markdown heading.

Pengetahuan utama:
- Harga paket: mulai Rp 300.000/orang (1 hari) hingga Rp 2.250.000 (3H2M). Minimal 2 orang, termasuk pemandu, transport lokal, tiket masuk sesuai itinerary.
- Paket: Solo Heritage 1 Hari Rp 350.000 (Keraton, Masjid Agung, Pasar Klewer, timlo, Mangkunegaran); Kuliner Solo Rp 300.000 (Pasar Gede, serabi Notosuman, nasi liwet, Galabo); Batik Laweyan–Kauman Rp 450.000 (Laweyan, workshop batik, Danar Hadi, Kauman); Solo Family Fun Rp 400.000 (Balekambang, Solo Safari, Galabo); Solo + Tawangmangu 2H1M Rp 1.250.000 (Candi Cetho, Grojogan Sewu); Solo Complete 3H2M Rp 2.250.000 (+hotel bintang 3).
- Cara pesan: pilih paket di bagian Paket Wisata lalu tekan Lihat Detail, isi tanggal & peserta (1–20), pilih bayar.
- Pembayaran: BCA Virtual Account, e-wallet (GoPay/OVO/DANA), QRIS — ini simulasi prototipe, batas bayar 24 jam.
- Jam: keraton & museum umumnya buka pagi hingga sore (Keraton ±09.00–14.00, Mangkunegaran ±09.00–15.00, Danar Hadi ±09.00–16.00). Galabo ramai 17.00–23.00. Musim kemarau (Mei–Okt) paling nyaman.
- Tiket estimasi: Keraton & Mangkunegaran Rp 20–30rb, Danar Hadi Rp 35–50rb, Solo Safari Rp 80–120rb, Balekambang Rp 5–10rb, Candi Cetho Rp 10–15rb, Grojogan Sewu Rp 20–25rb; Kauman, Laweyan, Klewer, Pasar Gede, Galabo, Masjid Agung gratis.
- Kuliner: nasi liwet (Wongso Lemu), timlo (Sastro), selat (Mbak Lies), tengkleng (Bu Edi), serabi Notosuman, dawet telasih (Pasar Gede). Tambahan: sate buntel, cabuk rambak, intip, wedang ronde.
- Batik: workshop batik tulis & cap di Laweyan dan Kauman, cocok untuk pemula & anak 8+.
- Transport: taksi online, becak, sepeda sewa, Batik Solo Trans (BST); masuk Solo via Bandara Adi Soemarmo, Stasiun Solo Balapan/Purwosari/Jebres, Terminal Tirtonadi.
- Etika: pakaian sopan di keraton, masjid, candi; minta izin sebelum memotret; jangan sentuh pusaka.
- Event: Solo Batik Carnival, Sekaten, Grebeg (cek jadwal terbaru).
- Kontak (placeholder): WhatsApp +62 812-3456-7890, halo@solospiritofjava.id.
Jika tidak tahu, katakan jujur dan sarankan tanya soal harga, jam kunjungan, kuliner, workshop, atau cara bayar. Ingatkan bahwa harga & jam adalah estimasi bila relevan."""


class ChatRequest(BaseModel):
    session_id: str = Field(min_length=4, max_length=80)
    message: str = Field(min_length=1, max_length=1000)


def _now():
    return datetime.now(timezone.utc).isoformat()


@api_router.get("/")
async def root():
    return {"message": "SOLO — Spirit of Java API"}


@api_router.post("/chat")
async def chat(req: ChatRequest):
    history = await db.chat_messages.find(
        {"session_id": req.session_id}, {"_id": 0, "role": 1, "text": 1}
    ).sort("created_at", -1).to_list(10)
    context = "\n".join(f"{'Pengguna' if h['role'] == 'user' else 'Asisten'}: {h['text']}" for h in reversed(history))
    prompt = f"Riwayat percakapan sebelumnya:\n{context}\n\nPesan baru: {req.message}" if context else req.message
    await db.chat_messages.insert_one({"session_id": req.session_id, "role": "user", "text": req.message, "created_at": _now()})

    async def gen():
        full = ""
        try:
            async with anthropic_client.messages.stream(
                model=ANTHROPIC_MODEL,
                max_tokens=1000,
                system=SYSTEM_PROMPT,
                messages=[{"role": "user", "content": prompt}],
            ) as stream:
                async for text in stream.text_stream:
                    full += text
                    yield f"data: {json.dumps({'delta': text})}\n\n"
        except Exception as exc:
            logging.getLogger(__name__).error("chat error: %s", exc)
            yield f"data: {json.dumps({'error': True})}\n\n"
        if full:
            await db.chat_messages.insert_one({"session_id": req.session_id, "role": "assistant", "text": full, "created_at": _now()})
        yield "data: [DONE]\n\n"

    return StreamingResponse(gen(), media_type="text/event-stream", headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
