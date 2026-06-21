import os

from fastapi import FastAPI
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from typing import List
import uvicorn

app = FastAPI(title="Embedding Service")

model = SentenceTransformer('all-MiniLM-L6-v2')


class TextRequest(BaseModel):
    text: str


class BatchTextRequest(BaseModel):
    texts: List[str]


@app.post('/embed/text')
def embed_text(req: TextRequest):
    emb = model.encode(req.text, normalize_embeddings=True)
    return {"embedding": emb.tolist()}


@app.post('/embed/batch')
def embed_batch(req: BatchTextRequest):
    embs = model.encode(req.texts, normalize_embeddings=True)
    return {"embeddings": [e.tolist() for e in embs]}


@app.post('/health')
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", "5000")))
