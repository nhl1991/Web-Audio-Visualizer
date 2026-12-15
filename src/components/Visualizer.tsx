// "canvas.getContext(""2d"")"	2D 렌더링 객체 생성
// ctx.clearRect()	            이전 프레임 지우기
// ctx.fillRect()	              사각형 그리기
// ctx.fillStyle	              색상 지정
// requestAnimationFrame()	    다음 프레임 렌더링 예약
// cancelAnimationFrame()	      예약된 프레임 취소
import { useRef, useEffect } from "react";
type VisualizerMode = "spectrum" | "gradient" | "glow" | "mirror";

interface VisualizerProps {
  getFrequencyData: () => Uint8Array<ArrayBuffer> | undefined;
  mode: VisualizerMode;
}

export default function Visualizer({
  getFrequencyData,
  mode,
}: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const data = getFrequencyData();

      // TODO 1. 이전 프레임 지우기

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (data) {
        // TODO 2. 막대 너비 계산
        const barWidth = canvas.width / data.length;
        // const heightScale = 0.7;
        ctx.save();
        if (mode === "mirror") {
          const centerY = canvas.height / 2; // 캔버스 중앙 y 좌표
          data.forEach((value, index) => {
            const barHeight = (value / 255) * centerY; // 중앙 기준 막대 높이
            const x = index * barWidth;
            const y = centerY - barHeight;
            const hue = (index / data.length) * 360;

            ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
            ctx.fillRect(x, y, barWidth * 0.8, barHeight * 2);
          });
        } else
          data.forEach((value, index) => {
            // TODO 3. 주파수 배열 순회
            // TODO 4. 막대 높이와 x, y 좌표 계산
            const x = index * barWidth;
            const barHeight = (value / 255) * canvas.height;
            const y = canvas.height - barHeight;
            // TODO 5. fillRect()로 막대 그리기
            if (mode === "spectrum") {
              const hue = (index / data.length) * 360;
              ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
            } else if (mode === "gradient") {
              const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
              gradient.addColorStop(0, "#ca38c3");
              gradient.addColorStop(0.5, "#460fd0");
              gradient.addColorStop(1, "#32cae4");
              ctx.fillStyle = gradient;
            } else if (mode === "glow") {
              ctx.shadowColor = "#ffffff";
              ctx.shadowBlur = 10;
              ctx.shadowOffsetX = 0;
              ctx.shadowOffsetY = 0;
            }

            ctx.fillRect(x, y, barWidth * 0.8, barHeight);
          });
        ctx.restore();
      }

      // TODO 6. 다음 프레임 예약
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      // TODO 7. 애니메이션 취소
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [getFrequencyData, mode]);

  return <canvas ref={canvasRef} width={800} height={300} />;
}
