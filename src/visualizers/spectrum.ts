import getBassIntensity from "../lib/getBassIntensity";
import getSteppedIntensity from "../lib/getSteppedIntensity";
import type { VisualizerRenderer } from "./types";

export const renderSpectrum: VisualizerRenderer = ({ ctx, canvas, data }) => {
  const barWidth = canvas.width / data.length;
  const baseY = canvas.height;
  const bassIntensity = getBassIntensity(data);
  const steppedIntensity = getSteppedIntensity(bassIntensity);
  data.forEach((value, index) => {
    const x = index * barWidth;
    const barHeight = (value / 255) * baseY;
    const y = baseY - barHeight;
    const height = barHeight;

    // 막대마다 달라지는 스타일만 반복문 내부에서 처리
    const hue = (index / data.length) * 360 * steppedIntensity;
    ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
    ctx.fillRect(x, y, barWidth * 0.8, height);
  });
};
