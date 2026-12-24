import React, {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
} from "react";
import SeekBar from "./ui/SeekBar";
import FileControls from "./FileControls";
import PlaybackControls from "./PlaybackControls";
import VolumeControls from "./VolumeControls";
import AudioTitle from "./AudioTitle";

export default function PlaybackPanel({
  audioRef,
  initialize,
}: {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  initialize: () => Promise<void>;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isRepeat, setIsRepeat] = useState(false);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);

  const seekTo = useCallback(
    (time: number) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(audio.duration)) return;

      audio.currentTime = Math.min(audio.duration, Math.max(0, time));
    },
    [audioRef],
  );

  const seekBy = useCallback(
    (offset: number) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(audio.duration)) return;

      seekTo(audio.currentTime + offset);
    },
    [audioRef, seekTo],
  );

  // 재생 버튼
  const togglePlay = useCallback(
    async function togglePlay() {
      const audio = audioRef.current;

      if (!audio || !file) return;

      if (audio.paused) {
        try {
          await initialize();
          await audio.play();
        } catch (error) {
          console.error("Playback failed:", error);
        }
      } else {
        audio.pause();
      }
    },
    [audioRef, file, initialize],
  );
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setFile(file);
    },
    [],
  );
  const toggleRepeat = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.loop = !isRepeat;
    setIsRepeat(!isRepeat);
  }, [audioRef, isRepeat]);
  const toggleMuted = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
  }, [audioRef]);
  const onVolumeChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (!audioRef.current) return;
      audioRef.current.volume = Number(e.target.value) / 100;

      audioRef.current.muted = false;
    },
    [audioRef],
  );

  useEffect(() => {
    if (!file || !audioRef.current) return;

    const audio = audioRef.current;
    const url = URL.createObjectURL(file);

    audio.src = url;

    const autoPlay = async () => {
      // void 자체에는 에러 처리 기능이 없음.
      // 따라서 함수 내부에 try...catch가 없으면 Unhandled Promise Rejection이 발생할 수 있음.
      try {
        await initialize();
        await audio.play();
      } catch (error) {
        console.error("Playback failed:", error);
      }
    };
    //비동기 함수가 반환하는 Promise를 의도적으로 무시
    void autoPlay();

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();

      URL.revokeObjectURL(url);
    };
  }, [file, audioRef, initialize]);

  return (
    <>
      <div id="audio-player-wrapper">
        <AudioTitle file={file} />
        {file && (
          <SeekBar
            currentTime={currentTime}
            duration={duration}
            onSeek={seekTo}
          />
        )}
        <audio
          ref={audioRef}
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onSeeking={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onDurationChange={(e) => {
            const duration = e.currentTarget.duration;
            setDuration(Number.isFinite(duration) ? duration : 0);
          }}
          onLoadStart={() => {
            setLoading(true);
          }}
          onCanPlay={() => setLoading(false)}
          onError={() => setLoading(false)}
          onVolumeChange={(e) => {
            setVolume(e.currentTarget.volume);
            setMuted(e.currentTarget.muted);
          }}
          onEnded={() => setIsPlaying(false)}
          onEmptied={() => {
            setCurrentTime(0);
            setDuration(0);
            setIsPlaying(false);
          }}
        >
          Your browser does not support the audio element.
        </audio>
        <PlaybackControls
          isPlaying={isPlaying}
          isRepeat={isRepeat}
          seekBy={seekBy}
          togglePlay={togglePlay}
          toggleRepeat={toggleRepeat}
        />

        <VolumeControls
          muted={muted}
          volume={volume}
          toggleMuted={toggleMuted}
          onVolumeChange={onVolumeChange}
        />

        <FileControls loading={loading} handleFileChange={handleFileChange} />
      </div>
    </>
  );
}
