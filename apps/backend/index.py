import pandas as pd
import requests
from sklearn.metrics.pairwise import euclidean_distances
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import random


load_dotenv()

API_KEY =  os.getenv("API_KEY")


# Dataset: ogni film ha un profilo emozionale




from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

# --- Setup del server Flask ---
app = Flask(__name__)
CORS(app)

@app.route('/')
def index():
    return "Server is running!"

@app.route('/get-film', methods=['POST'])
def get_film():
  # read a CSV file
  data = pd.read_csv("film_real_emozioni.csv")


  df = pd.DataFrame(data,columns=["id","film", "felicità", "tristezza", "voglia_ridere", "voglia_piangere"])

  # Input dell'utente
  user = request.get_json()
  user_vector = [[user["felicità"], user["tristezza"], user["voglia_ridere"],user["voglia_piangere"]]]

  # Dataset vector
  film_vectors = df[["felicità", "tristezza", "voglia_ridere","voglia_piangere"]].values

  # Calcola la distanza euclidea
  distances  = euclidean_distances(user_vector, film_vectors)[0]

  min_dist = distances.min()
  tied_indices = [i for i, d in enumerate(distances) if d == min_dist]

  # 5) Scegli un indice a caso tra i pari merito
  chosen_idx = random.choice(tied_indices)
  id_suggest_film = df.iloc[chosen_idx]["id"]

  print(f"distances: {distances}")
  print(f"min_dist: {min_dist}")
  print(f"tied_indices: {tied_indices}")
  print(f"chosen_idx: {chosen_idx}")

  # print(f"🎬 Film suggerito (più simile emotivamente): {id_suggest_film}")

  url = f"https://api.themoviedb.org/3/movie/{id_suggest_film}?api_key={API_KEY}"
  response = requests.get(url).json()
  title = response.get("title", "Unknown")
  vote_average = response.get("vote_average", 0)
  poster_path = response.get("poster_path", "Unknown")
  # print(f"🎬 Film suggerito (più simile emotivamente): {title} ({vote_average})")
  return jsonify({'film_name': str(title), 'vote_average': str(vote_average), 'poster_path': str(poster_path)})

if __name__ == '__main__':
    # Avvia il server sulla porta 5000
    app.run(host='0.0.0.0', port=5000, debug=True)

