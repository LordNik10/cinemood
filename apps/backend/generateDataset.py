import requests
import pandas as pd
from dotenv import load_dotenv
import os


load_dotenv()

API_KEY =  os.getenv("API_KEY")
CSV_FILENAME = "./apps/backend/film_real_emozioni.csv"

GENRE_TO_EMOTION = {
    "Comedy":    {"felicità": 0.9, "tristezza": 0.1, "voglia_ridere": 1.0, "voglia_piangere": 0.0},
    "Drama":     {"felicità": 0.3, "tristezza": 0.9, "voglia_ridere": 0.1, "voglia_piangere": 1.0},
    "Romance":   {"felicità": 0.7, "tristezza": 0.4, "voglia_ridere": 0.5, "voglia_piangere": 0.6},
    "Action":    {"felicità": 0.8, "tristezza": 0.2, "voglia_ridere": 0.4, "voglia_piangere": 0.1},
    "Horror":    {"felicità": 0.1, "tristezza": 0.3, "voglia_ridere": 0.1, "voglia_piangere": 0.4},
}

def get_genre_map():
    url = f"https://api.themoviedb.org/3/genre/movie/list?api_key={API_KEY}&language=en-US"
    response = requests.get(url).json()
    return {g["id"]: g["name"] for g in response["genres"]}

def get_movies(genre_map, page=1):
    url = f"https://api.themoviedb.org/3/movie/top_rated?api_key={API_KEY}&language=en-US&page={page}"
    response = requests.get(url).json()
    results = []
    
    for movie in response.get("results", []):
        title = movie.get("title", "Unknown")
        genre_ids = movie.get("genre_ids", [])
        first_id = genre_ids[0] if genre_ids else None
        genre_name = genre_map.get(first_id, "Drama")
        emotion = GENRE_TO_EMOTION.get(genre_name, GENRE_TO_EMOTION["Drama"])
        
        results.append({
            "id": movie.get("id", 0),
            "film": title,
            "genere": genre_name,
            **emotion
        })
    
    return pd.DataFrame(results)

# --- Main Execution ---
genre_map = get_genre_map()
print(genre_map)

# Scarica nuova pagina (modifica qui la pagina)
pages = 15

for page in range(1,pages):
    df_new = get_movies(genre_map, page=page)

    # Leggi CSV esistente se c'è
    if os.path.exists(CSV_FILENAME):
        df_existing = pd.read_csv(CSV_FILENAME)
        df_combined = pd.concat([df_existing, df_new], ignore_index=True)
        df_combined = df_combined.drop_duplicates(subset=["film"])
    else:
        df_combined = df_new

    # Salva di nuovo
    df_combined.to_csv(CSV_FILENAME, index=False)
    print(f"✅ Aggiunta pagina {page} al CSV esistente ({len(df_combined)} film totali).")
