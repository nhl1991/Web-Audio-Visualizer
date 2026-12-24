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
const TRAIL_DECAY = 0.1;
const MAX_DELTA_TIME = 0.05;
const TARGET_FPS = 60;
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
    let previousTimestamp: number | null = null;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const draw = (timestamp: number) => {
      if (previousTimestamp === null) {
        previousTimestamp = timestamp;
      }
      const deltaTime = Math.min(
        (timestamp - previousTimestamp) / 1000,
        MAX_DELTA_TIME,
      );
      const frameScale = deltaTime * TARGET_FPS;

      const raw =
        mode === "waveform" ? getTimeDomainData() : getFrequencyData();

      if (isParticleMode(mode) && trailEnabled) {
        const retention = 1 - TRAIL_DECAY;
        const remainingOpacity = Math.pow(retention, frameScale);

        /** Trail mode */
        ctx.save();

        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = 1 - remainingOpacity;
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.restore();
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      if (raw && raw.length > 0) {
        const data =
          mode === "waveform" || isParticleMode(mode)
            ? raw
            : aggregateFrequencyData(raw, 32);
        ctx.save();
        const isPlaying = getIsPlaying();
        renderers[mode]({ ctx, canvas, data, frameScale, isPlaying });

        ctx.restore();
      }

      previousTimestamp = timestamp;
      animationRef.current = requestAnimationFrame(draw);
    };
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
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
