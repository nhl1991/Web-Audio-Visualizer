import { BASS_BIN_COUNT, PEAK_INTENSITY } from "../visualizers/particles/config";

function getSteppedIntensity(data: Uint8Array<ArrayBuffer>) {
  const bassData = data.slice(0, BASS_BIN_COUNT);
  const bassSum = bassData.reduce((sum, value) => sum + value, 0);
  const bassAverage = bassSum / bassData.length;
  const bassIntensity = bassAverage / 255;
  const colorIntensity = Math.min(bassIntensity / PEAK_INTENSITY, 1);

  const steppedIntensity = Math.round(colorIntensity * 20) / 20;
  return steppedIntensity;
}

export default getSteppedIntensity;
