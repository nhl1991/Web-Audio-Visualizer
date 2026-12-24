import type { VisualizerRenderer } from "./types";

export const renderCircular: VisualizerRenderer = ({ ctx, canvas, data }) => {
  const angleStep = Math.PI / data.length;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 180;
  const maxBarHeight = 60;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  data.forEach((value, index) => {
    const angle = index * angleStep;
    const barHeight = (value / 255) * maxBarHeight;
    const cos = Math.cos(angle); // X좌표
    const sin = Math.sin(angle); // Y좌표
    // TODO 1. 시작점 좌표 계산
    const startX = centerX + radius * cos;
    const startY = centerY + radius * sin;
    // TODO 2. 끝점 좌표 계산
    const endX = centerX + (radius + barHeight) * cos;
    const endY = centerY + (radius + barHeight) * sin;
    // TODO 3. HSL 색상 지정
    const startMirrorY = 2 * centerY - startY;
    const endMirrorY = 2 * centerY - endY;

    const hue = (index / data.length) * 360;
    ctx.strokeStyle = `hsl(${hue}, 80%, 60%)`;

    // ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
    // TODO 4. beginPath() 호출
    ctx.beginPath();
    // TODO 5. moveTo(), lineTo() 호출

    // 첫 번째 막대
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);

    ctx.moveTo(startX, startMirrorY);
    ctx.lineTo(endX, endMirrorY);

    // TODO 6. stroke() 호출
    ctx.stroke();
  });
};
