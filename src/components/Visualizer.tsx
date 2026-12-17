// "canvas.getContext(""2d"")"	2D 렌더링 객체 생성
// ctx.clearRect()	            이전 프레임 지우기
// ctx.fillRect()	              사각형 그리기
// ctx.fillStyle	              색상 지정
// requestAnimationFrame()	    다음 프레임 렌더링 예약
// cancelAnimationFrame()	      예약된 프레임 취소
import { useRef, useEffect } from "react";
import Expand from "../assets/Expand";
import type { VisualizerMode } from "../visualizers/types";
import { renderers } from "../visualizers";
import aggregateFrequencyData from "../lib/aggregateFrequencyData";

interface VisualizerProps {
  getFrequencyData: () => Uint8Array<ArrayBuffer> | undefined;
  getTimeDomainData: () => Uint8Array<ArrayBuffer> | undefined;
  mode: VisualizerMode;
}

export default function Visualizer({
  getFrequencyData,
  getTimeDomainData,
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
    const draw = () => {
      const raw = mode === 'waveform' ? getTimeDomainData() : getFrequencyData();

      // TODO 1. 이전 프레임 지우기
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (raw) {
        // TODO 2. 막대 너비 계산

        if (raw && raw.length > 0) {
          const data = aggregateFrequencyData(raw, 32);
          ctx.save();

          renderers[mode]({ ctx, canvas, data });

          ctx.restore();
        }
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
      <canvas id="audio-visualizer" ref={canvasRef} width={1920} height={1080} />
      <button
        id="toggleFullscreen"
        className="player-button"
        onClick={handleFullscreen}
        aria-label="Enter fullscreen"
      >
        <Expand />
      </button>
    </>
  );
}
