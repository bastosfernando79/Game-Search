from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

df = pd.read_csv(r"D:\ProjetodeDados1\backend\Video_Games_Sales_Cleaned.csv")

@app.get("/search")
def search(title: str = Query(..., description="Nome do jogo")):
    result = df[df["title"].str.lower() == title.strip().lower()]

    if result.empty:
        return []

    records = []
    for _, row in result.iterrows():
        records.append({
            "title": row.get("title"),
            "console": row.get("console"),
            "genre": row.get("genre"),
            "publisher": row.get("publisher"),
            "developer": row.get("developer"),
            "critic_score": row.get("critic_score"),
            "total_sales": row.get("total_sales"),
            "release_year": row.get("release_year"),
        })

    return records