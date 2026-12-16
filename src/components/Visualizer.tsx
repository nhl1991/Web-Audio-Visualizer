// "canvas.getContext(""2d"")"	2D 렌더링 객체 생성
// ctx.clearRect()	            이전 프레임 지우기
// ctx.fillRect()	              사각형 그리기
// ctx.fillStyle	              색상 지정
// requestAnimationFrame()	    다음 프레임 렌더링 예약
// cancelAnimationFrame()	      예약된 프레임 취소
import { useRef, useEffect } from "react";
import Expand from "../assets/Expand";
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
  const handleFullscreen = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await canvas.requestFullscreen();
    }
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
    gradient.addColorStop(0, "#ca38c3");
    gradient.addColorStop(0.5, "#460fd0");
    gradient.addColorStop(1, "#32cae4");

    const isMirror = mode === "mirror";
    const baseY = isMirror
      ? canvas.height / 2
      : canvas.height;

    const draw = () => {
      const data = getFrequencyData();
      // TODO 1. 이전 프레임 지우기

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (data) {
        // TODO 2. 막대 너비 계산
        const barWidth = canvas.width / data.length;
        // const heightScale = 0.7;
        ctx.save();

        if (mode === "gradient") {
          ctx.fillStyle = gradient;
        } else if (mode === "glow") {
          ctx.fillStyle = "#a5f3fc";
          ctx.shadowColor = "#22d3ee";
          ctx.shadowBlur = 10;
        }

        data.forEach((value, index) => {
          const x = index * barWidth;
          const barHeight = (value / 255) * baseY;
          const y = baseY - barHeight;
          const height = isMirror
            ? barHeight * 2
            : barHeight;

          // 막대마다 달라지는 스타일만 반복문 내부에서 처리
          if (mode === "spectrum" || mode === "mirror") {
            const hue = (index / data.length) * 360;
            ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
          }
          ctx.fillRect(x, y, barWidth * 0.8, height);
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

  return (
    <>
      <canvas id="audio-visualizer" ref={canvasRef} width={800} height={300} />
      <button id="toggleFullscreen" className="player-button" onClick={handleFullscreen} aria-label="Enter fullscreen">
        <Expand />
      </button>
    </>
  );
}
