import Muted from "../assets/Muted";
import Volume from "../assets/Volume";
import { memo, type ChangeEvent } from "react";
const VolumeControls = memo(function VolumeControls({
  muted,
  volume,
  toggleMuted,
  onVolumeChange,
}: {
  muted: boolean;
  volume: number;
  toggleMuted: () => void;
  onVolumeChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <span id="audio-volume-wrapper">
      <button
        className="player-button"
        onClick={toggleMuted}
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted ? <Muted /> : <Volume />}
      </button>
      <input
        type="range"
        min="0"
        max="100"
        value={muted ? 0 : volume * 100}
        onChange={onVolumeChange}
        aria-label="Volume slider"
      />
    </span>
  );
});

export default VolumeControls;
