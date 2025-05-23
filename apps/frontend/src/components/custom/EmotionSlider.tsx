import { Slider } from "@/components/ui/slider";

interface EmotionSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  icon: string;
}

const EmotionSlider = ({
  label,
  value,
  onChange,
  icon,
}: EmotionSliderProps) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <label className="text-lg font-medium text-white/90 capitalize">
          {label}
        </label>
      </div>
      <div className="px-2">
        <Slider
          value={[value]}
          onValueChange={(values) => onChange(values[0])}
          max={10}
          min={0}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-white/60 mt-2">
          <span>1</span>
          <span className="font-semibold text-white/80">{value}</span>
          <span>10</span>
        </div>
      </div>
    </div>
  );
};

export default EmotionSlider;
