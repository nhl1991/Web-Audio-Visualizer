import type { VisualizerMode } from "../visualizers/types";

export const barCounts: Record<VisualizerMode, number> = {
  spectrum: 64,
  gradient: 64,
  glow: 64,
  mirror: 64,
  circular: 32,
};