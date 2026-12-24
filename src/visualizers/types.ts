export type VisualizerMode =
  | "spectrum"
  | "gradient"
  | "glow"
  | "mirror"
  | "circular"
  | "waveform"
  | "particles"
  | "random"
  | "radial"
  | "spiral";

export interface RendererParams {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  data: Uint8Array<ArrayBuffer>;
  frameScale: number;
  isPlaying?: boolean;
}

export type VisualizerRenderer = (
  params: RendererParams
) => void;

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}