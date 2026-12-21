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
import { isParticleMode } from "../lib/isParticleMode";

interface VisualizerProps {
  getFrequencyData: () => Uint8Array<ArrayBuffer> | undefined;
  getTimeDomainData: () => Uint8Array<ArrayBuffer> | undefined;
  getIsPlaying: () => boolean;
  trailEnabled: boolean;
  mode: VisualizerMode;
}

export default function Visualizer({
  getFrequencyData,
  getTimeDomainData,
  getIsPlaying,
  mode,
  trailEnabled,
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
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    const draw = () => {
      const raw =
        mode === "waveform" ? getTimeDomainData() : getFrequencyData();

      // TODO 1. 이전 프레임 지우기
      if (isParticleMode(mode) && trailEnabled) {
        ctx.save();

        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = 0.1;
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.restore();
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      if (raw) {
        // TODO 2. 막대 너비 계산

        if (raw && raw.length > 0) {
          const data = aggregateFrequencyData(raw, 32);
          ctx.save();
          const isPlaying = getIsPlaying();
          renderers[mode]({ ctx, canvas, data, isPlaying });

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
  }, [getFrequencyData, getTimeDomainData, getIsPlaying, mode, trailEnabled]);

  return (
    <>
      <canvas id="audio-visualizer" ref={canvasRef} width={1280} height={720} />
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
