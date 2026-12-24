import type React from "react";
import type { VisualizerMode } from "../../visualizers/types";
import { isParticleMode } from "../../lib/isParticleMode";

export default function ModeSelector({
  visualizerMode,
  setVisualizerMode,
  isTrailEnabled,
  handleTrailEnabled,
}: {
  visualizerMode: VisualizerMode;
  setVisualizerMode: React.Dispatch<React.SetStateAction<VisualizerMode>>;
  isTrailEnabled: boolean;
  handleTrailEnabled: (offset: boolean) => void
}) {
//   const isParticleMode = isParticleMode(visualizerMode);
  return (
    <div id="visualizer-mode-wrapper">
      <ul id="visualizer-mode-list">
        <li>
          <button onClick={() => setVisualizerMode("spectrum")}>
            Spectrum
          </button>
        </li>
        <li>
          <button onClick={() => setVisualizerMode("gradient")}>
            Gradient
          </button>
        </li>
        <li>
          <button onClick={() => setVisualizerMode("glow")}>Glow</button>
        </li>
        <li>
          <button onClick={() => setVisualizerMode("mirror")}>Mirror</button>
        </li>
        <li>
          <button onClick={() => setVisualizerMode("circular")}>
            Circular
          </button>
        </li>
        <li>
          <button onClick={() => setVisualizerMode("waveform")}>
            Waveform
          </button>
        </li>
        <li>
          <button onClick={() => setVisualizerMode("particles")}>
            Particles
          </button>
        </li>
      </ul>
      {isParticleMode(visualizerMode) && (
        <>
        <ul id="particle-mode-list">
          <li>
            <button onClick={() => setVisualizerMode("random")}>
              Particles
            </button>
          </li>
          <li>
            <button onClick={() => setVisualizerMode("radial")}>Radial</button>
          </li>
          <li>
            <button onClick={() => setVisualizerMode("spiral")}>Spiral</button>
          </li>
        </ul>
        <span>
          <input id="trail" type="checkbox" name="trail" checked={isTrailEnabled} onChange={(e) => handleTrailEnabled(e.currentTarget.checked)} />
          <label htmlFor="trail">Trail</label>
        </span>
        </>
      )}
    </div>
  );
}
