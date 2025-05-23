import pandas as pd
import requests
from sklearn.metrics.pairwise import euclidean_distances
from dotenv import load_dotenv
import os


load_dotenv()

API_KEY =  os.getenv("API_KEY")


def get_film():
  # read a CSV file
  data = pd.read_csv("film_real_emozioni.csv")


  df = pd.DataFrame(data,columns=["id","film", "felicità", "tristezza", "voglia_ridere", "voglia_piangere"])

  # Input dell'utente
  user = {"felicità": 0.6, "tristezza": 0.2, "voglia_ridere": 0.4,"voglia_piangere": 0.1}
  user_vector = [[user["felicità"], user["tristezza"], user["voglia_ridere"],user["voglia_piangere"]]]

  # Dataset vector
  film_vectors = df[["felicità", "tristezza", "voglia_ridere","voglia_piangere"]].values

  # Calcola la distanza euclidea
  distance = euclidean_distances(user_vector, film_vectors)[0]

  # Trova il film più vicino
  min_index = distance.argmin()
  id_suggest_film = df.iloc[min_index]["id"]

  print(f"🎬 Film suggerito (più simile emotivamente): {id_suggest_film}")

  url = f"https://api.themoviedb.org/3/movie/{id_suggest_film}?api_key={API_KEY}"
  response = requests.get(url).json()
  title = response.get("title", "Unknown")
  vote_average = response.get("vote_average", 0)
  print(f"🎬 Film suggerito (più simile emotivamente): {title} ({vote_average})")

get_film()