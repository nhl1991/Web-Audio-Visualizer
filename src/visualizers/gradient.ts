import getGradient from "../lib/getGradient";
import type { VisualizerRenderer } from "./types";

const BASS_BIN_COUNT = 64;
const PEAK_INTENSITY = 0.7;
export const renderGradient: VisualizerRenderer = ({ ctx, canvas, data }) => {
  const bassData = data.slice(0, BASS_BIN_COUNT);
  const bassSum = bassData.reduce((sum, value) => sum + value, 0);
  const bassAverage = bassSum / bassData.length;
  const bassIntensity = bassAverage / 255;
  const colorIntensity = Math.min(bassIntensity / PEAK_INTENSITY, 1);

  const steppedIntensity = Math.round(colorIntensity * 20) / 20;
  
  ctx.fillStyle = getGradient(ctx, canvas.height, steppedIntensity);

  const barWidth = canvas.width / data.length;
  const baseY = canvas.height;

  data.forEach((value, index) => {
    const x = index * barWidth;
    const barHeight = (value / 255) * baseY;
    const y = baseY - barHeight;
    const height = barHeight;

    ctx.fillRect(x, y, barWidth * 0.8, height);
  });
};
