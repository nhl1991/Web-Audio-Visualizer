import { useRef } from "react";
import useAudioAnalyser from "../hooks/useAudioAnalyser";
import VisualizerPanel from "./VisualizerPanel";
import PlaybackPanel from "./PlaybackPanel";
export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { initialize, getFrequencyData, getTimeDomainData, getIsPlaying } = useAudioAnalyser(audioRef);

  return (
    <>
      <VisualizerPanel getFrequencyData={getFrequencyData} getTimeDomainData={getTimeDomainData} getIsPlaying={getIsPlaying} />
      <PlaybackPanel audioRef={audioRef} initialize={initialize} />
    </>
  );
}
