import { memo } from "react";
import Backward from "../assets/Backward";
import Forward from "../assets/Forward";
import Pause from "../assets/Pause";
import Play from "../assets/Play";
import Repeat from "../assets/Repeat";

const PlaybackControls = memo(function PlaybackControls({
  isPlaying,
  isRepeat,
  seekBy,
  togglePlay,
  toggleRepeat,
}: {
  isPlaying: boolean;
  isRepeat: boolean;
  seekBy: (offset: number) => void;
  togglePlay: () => void;
  toggleRepeat: () => void;
}) {
  return (
    <>
      <span className="player-button-wrapper">
        <button
          className="player-button"
          onClick={() => seekBy(-10)}
          aria-label="Rewind 10 seconds"
        >
          <Backward />
        </button>
        <button
          className="player-button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause /> : <Play />}
        </button>

        <button
          className="player-button"
          onClick={() => seekBy(10)}
          aria-label="Skip forward 10 seconds"
        >
          <Forward />
        </button>

        <button
          className="player-button"
          onClick={toggleRepeat}
          aria-label="Repeat"
        >
          <Repeat className={isRepeat ? "audio-player-repeat" : ""} />
        </button>
      </span>
    </>
  );
});

export default PlaybackControls;
