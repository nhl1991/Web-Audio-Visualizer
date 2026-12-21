import formatTime from "../../lib/formatTime";
interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}
export default function ProgressBar({
  currentTime,
  duration,
  onSeek,
}: ProgressBarProps) {
  return (
    <>
      <div id="playback-wrapper">
        <input
          type="range"
          id="playback"
          min={0}
          max={duration}
          step={0.1}
          value={currentTime}
          onChange={(e) => {
            onSeek(Number(e.currentTarget.value));
          }}
          aria-label="Playback position"
        />
        <div id="playback-time">
          <p>{formatTime(currentTime)}</p>
          <p>{formatTime(duration)}</p>
        </div>
      </div>
    </>
  );
}
