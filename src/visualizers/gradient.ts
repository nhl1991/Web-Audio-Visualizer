import getBassIntensity from "../lib/getBassIntensity";
import getGradient from "../lib/getGradient";
import getSteppedIntensity from "../lib/getSteppedIntensity";
import type { VisualizerRenderer } from "./types";

export const renderGradient: VisualizerRenderer = ({ ctx, canvas, data }) => {
  const bassIntensity = getBassIntensity(data);
  const steppedIntensity = getSteppedIntensity(bassIntensity);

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
