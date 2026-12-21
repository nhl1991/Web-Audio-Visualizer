import getBassIntensity from "../lib/getBassIntensity";
import getGradient from "../lib/getGradient";
import getSteppedIntensity from "../lib/getSteppedIntensity";
import type { VisualizerRenderer } from "./types";

export const renderWaveform: VisualizerRenderer = ({ ctx, canvas, data }) => {
  if (data.length < 2) return;
  const sliceWidth = canvas.width / (data.length - 1);
  const centerY = canvas.height / 2;


  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  const gain = 0.5;
  const bassIntensity = getBassIntensity(data);
  const steppedIntensity = getSteppedIntensity(bassIntensity);

  ctx.strokeStyle = getGradient(ctx, canvas.height,steppedIntensity);
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  // TODO 1. 새로운 Path 생성
  ctx.beginPath();
  data.forEach((value, index) => {
    // TODO 2. X 좌표 계산
    const x = index * sliceWidth;
    // TODO 3. Y 좌표 계산
    // 128을 빼는 이유 : 오디오 신호의 중심을 0으로 만들기 위해
    const normalized = (value - 128) / 128;
    // centerY를 더하는 이유는 그 중심을 Canvas의 중앙으로 옮기기 위해
    const y = centerY + normalized * centerY * gain;

    // TODO 4. 첫 번째 데이터는 moveTo()
    // TODO 5. 나머지 데이터는 lineTo()
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  // TODO 6. 파형 그리기
  ctx.stroke();
};
