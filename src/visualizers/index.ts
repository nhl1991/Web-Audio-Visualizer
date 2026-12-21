import type {
  VisualizerMode,
  VisualizerRenderer,
} from "./types";

import { renderSpectrum } from "./spectrum";
import { renderGradient } from "./gradient";
import { renderGlow } from "./glow";
import { renderMirror } from "./mirror";
import { renderCircular } from "./circular";
import { renderWaveform } from "./waveform";
import { renderParticle } from "./particle";
import { renderRadial } from "./particles/radial";
import { renderRandom } from "./particles/random";
import { renderSpiral } from "./particles/spiral";

export const renderers: Record<
  VisualizerMode,
  VisualizerRenderer
> = {
  spectrum: renderSpectrum,
  gradient: renderGradient,
  glow: renderGlow,
  mirror: renderMirror,
  circular: renderCircular,
  waveform: renderWaveform,
  particles: renderParticle,
  random: renderRandom,
  radial: renderRadial,
  spiral: renderSpiral
};