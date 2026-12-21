import { PEAK_INTENSITY } from "../visualizers/particles/config";

function getSteppedIntensity(bassIntensity: number) {
  const colorIntensity = Math.min(bassIntensity / PEAK_INTENSITY, 1);
  const steppedIntensity = Math.round(colorIntensity * 20) / 20;

  return steppedIntensity;
}

export default getSteppedIntensity;
