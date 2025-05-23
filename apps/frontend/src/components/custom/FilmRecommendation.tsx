import { Card } from "@/components/ui/card";
import type { Film } from "@/features/FilmSelector";
import { Star } from "lucide-react";

interface FilmRecommendationProps {
  film: Film | null;
}

const FilmRecommendation = ({ film }: FilmRecommendationProps) => {
  if (!film) return null;

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 text-white">
      <div className="flex gap-4">
        <img
          src={`https://image.tmdb.org/t/p/w500/${film?.poster_path}`}
          alt={film.film_name}
          className="w-24 h-36 rounded-lg object-cover"
        />
        <div className="flex-1 space-y-3">
          <h3 className="text-2xl font-bold">{film.film_name}</h3>
          <div className="flex items-center gap-4 text-sm text-white/70">
            {/* <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{film.year}</span>
            </div> */}
            {/* <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{film.duration}</span>
            </div> */}
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{Math.round(film.vote_average)}/10</span>
            </div>
          </div>
          {/* <p className="text-purple-200 font-medium">{film.genre}</p> */}
          {/* <p className="text-white/80 leading-relaxed">{film.description}</p> */}
        </div>
      </div>
    </Card>
  );
};

export default FilmRecommendation;
