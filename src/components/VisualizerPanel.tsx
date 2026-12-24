import { useState } from "react";
import type { VisualizerMode } from "../visualizers/types";
import Visualizer from "./Visualizer";
import ModeSelector from "./ui/ModeSelector";

export default function VisualizerPanel({
  getFrequencyData,
  getTimeDomainData,
  getIsPlaying,
}: {
  getFrequencyData: () => Uint8Array<ArrayBuffer> | undefined;
  getTimeDomainData: () => Uint8Array<ArrayBuffer> | undefined;
  getIsPlaying: () => boolean;
}) {
  const [trailEnabled, setTrailEnabled] = useState(false);

  const [visualizerMode, setVisualizerMode] =
    useState<VisualizerMode>("spectrum");
  const handleTrailEnabled = (offset: boolean) => {
    setTrailEnabled(offset);
  };

  return (
    <>
      <div id="audio-visualizer-wrapper">
        <Visualizer
          getFrequencyData={getFrequencyData}
          getTimeDomainData={getTimeDomainData}
          getIsPlaying={getIsPlaying}
          trailEnabled={trailEnabled}
          mode={visualizerMode}
        />
      </div>
      <ModeSelector
        isTrailEnabled={trailEnabled}
        visualizerMode={visualizerMode}
        setVisualizerMode={setVisualizerMode}
        handleTrailEnabled={handleTrailEnabled}
      />
    </>
  );
}
