import React, { useRef, useState, useEffect } from "react";
import useAudioAnalyser from "../hooks/useAudioAnalyser";
import Play from "../assets/Play";
import Pause from "../assets/Pause";
import Music from "../assets/Music";
import ProgressBar from "./ui/ProgressBar";
import Repeat from "../assets/Repeat";
import Visualizer from "./Visualizer";
type VisualizerMode =
  | "spectrum"
  | "gradient"
  | "glow"
  | "mirror";
export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [visualizerMode, setVisualizerMode] = useState<VisualizerMode>("spectrum");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isRepeat, setIsRepeat] = useState(false);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const { initialize, getFrequencyData } = useAudioAnalyser(audioRef);
  const [volume, setVolume] = useState(1);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFile(file);
  };

  // 오디오 재생 위치를 이동하는 함수
  const handleSeek = (offset: number) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = Math.min(
      audio.duration,
      Math.max(0, audio.currentTime + offset),
    );
  };
  const handleTogglePlay = async () => {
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
  };
  useEffect(() => {
    if (!file || !audioRef.current) return;

    const audio = audioRef.current;
    const url = URL.createObjectURL(file);

    audio.src = url;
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
  }, [file]);

  return (
    <article>
      <div>
        <span>
          <Music />
          {file?.name}
        </span>
        {file && (
          <ProgressBar
            currentTime={currentTime}
            duration={duration}
            onSeek={handleSeek}
          />
        )}
      </div>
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
      <span>
        <button onClick={() => handleSeek(-10)}>10초 되감기</button>
        <button className="audio-player-button" onClick={handleTogglePlay}>
          {isPlaying ? <Pause /> : <Play />}
        </button>

        <button onClick={() => handleSeek(10)}>10초 빨리감기</button>
      </span>
      <div>
        <button
          className={
            `audio-player-button` + (isRepeat ? " audio-player-repeat" : "")
          }
          onClick={() => {
            if (!audioRef.current) return;
            audioRef.current.loop = !isRepeat;
            setIsRepeat(!isRepeat);
          }}
        >
          <Repeat />
        </button>
        <button
          onClick={() => {
            if (!audioRef.current) return;
            audioRef.current.muted = !audioRef.current.muted;
          }}
        >
          뮤트
        </button>
      </div>
      <span>
        <input
          type="range"
          min="0"
          max="100"
          value={volume * 100}
          onChange={(e) => {
            if (!audioRef.current) return;
            audioRef.current.volume = Number(e.target.value) / 100;
          }}
        />
      </span>
      <input type="file" accept="audio/*" onChange={handleFileChange} />
      {loading && <p>Loading...</p>}

      <button
        onClick={() => {
          const data = getFrequencyData();
          console.log(data ? Array.from(data) : undefined);
        }}
      >
        주파수 데이터 확인
      </button>
      <ul id="visualizer-mode-list">
        <li><button onClick={() => setVisualizerMode("spectrum")}>Spectrum</button></li>
        <li><button onClick={() => setVisualizerMode("gradient")}>Gradient</button></li>
        <li><button onClick={() => setVisualizerMode("glow")}>Glow</button></li>
        <li><button onClick={() => setVisualizerMode("mirror")}>Mirror</button></li>
      </ul>
      <Visualizer
        getFrequencyData={getFrequencyData}
        mode={visualizerMode}
      />
    </article>
  );
}
