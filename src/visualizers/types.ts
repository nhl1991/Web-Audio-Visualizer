export type VisualizerMode =
  | "spectrum"
  | "gradient"
  | "glow"
  | "mirror"
  | "circular"
  | "waveform"
  | "particles";

export interface RendererParams {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  data: Uint8Array<ArrayBuffer>;
}

export type VisualizerRenderer = (
  params: RendererParams
) => void;