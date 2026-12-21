import type { VisualizerMode } from "../visualizers/types";

export function isParticleMode(mode: VisualizerMode) {
  return ["particles", "random", "radial", "spiral"].includes(mode);
}
