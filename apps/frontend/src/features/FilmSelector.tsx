import EmotionSlider from "@/components/custom/EmotionSlider";
import FilmRecommendation from "@/components/custom/FilmRecommendation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Film, Sparkles } from "lucide-react";
import { useState } from "react";

interface EmotionValues {
  felicita: number;
  tristezza: number;
  vogliaRidere: number;
  vogliaPiangere: number;
}
export interface Film {
  film_name: string;
  vote_average: number;
  poster_path?: string;
}

const emotionTypes = [
  { key: "felicita" as keyof EmotionValues, label: "felicità", icon: "😊" },
  { key: "tristezza" as keyof EmotionValues, label: "tristezza", icon: "😢" },
  {
    key: "vogliaRidere" as keyof EmotionValues,
    label: "voglia di ridere",
    icon: "😂",
  },
  {
    key: "vogliaPiangere" as keyof EmotionValues,
    label: "voglia di piangere",
    icon: "😭",
  },
];

const FilmSelector = () => {
  const [emotions, setEmotions] = useState<EmotionValues>({
    felicita: 5,
    tristezza: 5,
    vogliaRidere: 5,
    vogliaPiangere: 5,
  });

  const [recommendedFilm, setRecommendedFilm] = useState<Film>();
  const [isGenerating, setIsGenerating] = useState(false);

  const updateEmotion = (emotion: keyof EmotionValues, value: number) => {
    setEmotions((prev) => ({
      ...prev,
      [emotion]: value,
    }));
  };

  const getFilm = async () => {
    setIsGenerating(true);
    const risposta = await fetch(`${import.meta.env.VITE_BASE_URL}/get-film`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        felicità: emotions.felicita / 10,
        tristezza: emotions.tristezza / 10,
        voglia_ridere: emotions.vogliaRidere / 10,
        voglia_piangere: emotions.vogliaPiangere / 10,
      }),
    });

    const data = await risposta.json();
    console.log("Predizione:", data);
    setRecommendedFilm(data);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Film className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              CineMood
            </h1>
          </div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Scopri il film perfetto per il tuo stato d'animo. Regola i tuoi
            sentimenti e lascia che ti consigliamo il cinema ideale.
          </p>
        </div>

        {/* Emotion Sliders */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Come ti senti oggi?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {emotionTypes.map((emotion) => (
              <EmotionSlider
                key={emotion.key}
                label={emotion.label}
                value={emotions[emotion.key]}
                onChange={(value) => updateEmotion(emotion.key, value)}
                icon={emotion.icon}
              />
            ))}
          </div>
        </Card>

        {/* Generate Button */}
        <div className="text-center">
          <Button
            onClick={getFilm}
            disabled={isGenerating}
            size="lg"
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold py-4 px-8 text-lg rounded-full transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:scale-100"
          >
            {isGenerating ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Cerco il film perfetto...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Trova il mio film
              </div>
            )}
          </Button>
        </div>

        {/* Film Recommendation */}
        {recommendedFilm && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <FilmRecommendation film={recommendedFilm} />
          </div>
        )}
      </div>
    </div>
  );
};

export default FilmSelector;
