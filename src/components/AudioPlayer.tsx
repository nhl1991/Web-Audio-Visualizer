import React, { useRef, useState, useEffect } from "react";
import useAudioAnalyser from "../hooks/useAudioAnalyser";
import Play from "../assets/Play";
import Pause from "../assets/Pause";
import Music from "../assets/Music";
import ProgressBar from "./ui/ProgressBar";
import Repeat from "../assets/Repeat";
import Visualizer from "./Visualizer";
import Backward from "../assets/Backward";
import Forward from "../assets/Forward";
import Muted from "../assets/Muted";
import Volume from "../assets/Volume";
import type { VisualizerMode } from "../visualizers/types";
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
  const { initialize, getFrequencyData, getTimeDomainData } = useAudioAnalyser(audioRef);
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
  // 재생 버튼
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
    <>
      <div id="audio-visualizer-wrapper">
        <Visualizer
          getFrequencyData={getFrequencyData}
          getTimeDomainData={getTimeDomainData}
          mode={visualizerMode}
        />
      </div>
      <div id="visualizer-mode-wrapper">
        <ul id="visualizer-mode-list">
          <li><button onClick={() => setVisualizerMode("spectrum")}>Spectrum</button></li>
          <li><button onClick={() => setVisualizerMode("gradient")}>Gradient</button></li>
          <li><button onClick={() => setVisualizerMode("glow")}>Glow</button></li>
          <li><button onClick={() => setVisualizerMode("mirror")}>Mirror</button></li>
          <li><button onClick={() => setVisualizerMode("circular")}>Circular</button></li>
          <li><button onClick={() => setVisualizerMode("waveform")}>Waveform</button></li>
          <li><button onClick={() => setVisualizerMode("particles")}>Particles</button></li>
        </ul>
      </div>
      <div id="audio-player-wrapper">
        <span id="audio-title">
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
        <span className="player-button-wrapper">
          <button className="player-button" onClick={() => handleSeek(-10)} aria-label="Rewind 10 seconds"><Backward /></button>
          <button className="player-button" onClick={handleTogglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <Pause /> : <Play />}
          </button>

          <button className="player-button" onClick={() => handleSeek(10)} aria-label="Skip forward 10 seconds"><Forward /></button>
        </span>
        <div>
          <button
            className=
            "player-button"

            onClick={() => {
              if (!audioRef.current) return;
              audioRef.current.loop = !isRepeat;
              setIsRepeat(!isRepeat);
            }}
            aria-label="Repeat"
          >
            <Repeat className={isRepeat ? "audio-player-repeat" : ""} />
          </button>

        </div>
        <span id="audio-volume-wrapper">
          <button
            className="player-button"
            onClick={() => {
              if (!audioRef.current) return;
              audioRef.current.muted = !audioRef.current.muted;
            }}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <Muted /> : <Volume />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={muted ? 0 : volume * 100}
            onChange={(e) => {
              if (!audioRef.current) return;
              audioRef.current.volume = Number(e.target.value) / 100;
              
              audioRef.current.muted = false;
            }}
            aria-label="Volume slider"
          />
        </span>
        <input type="file" accept="audio/*" onChange={handleFileChange} />
        {loading && <p>Loading...</p>}

      </div>
    </>
  );
}
