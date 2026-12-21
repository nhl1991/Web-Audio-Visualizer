import { useRef, useEffect, useCallback } from "react";

export default function useAudioAnalyser(
  audioRef: React.RefObject<HTMLAudioElement | null>,
) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const timeDomainDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);

  const initialize = async () => {
    if (!audioRef.current) return;
    // TODO: AudioContext 생성
    if (!audioContextRef.current) {
      const audioContext = new AudioContext();
      // TODO: SourceNode 생성 및 기존 audio 요소 연결
      const source = audioContext.createMediaElementSource(audioRef.current);
      // TODO: AnalyserNode 생성 및 주파수 분석기 생성
      const analyser = audioContext.createAnalyser();
      // TODO: 각 오디오 노드 연결
      source.connect(analyser);
      analyser.connect(audioContext.destination);

      // 오디오 주파수 분석
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      // TODO: Uint8Array 생성
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      timeDomainDataRef.current = new Uint8Array(analyser.fftSize);
      // TODO: AudioContext.resume()
      dataArrayRef.current = dataArray;
      audioContextRef.current = audioContext;
      sourceRef.current = source;
      analyserRef.current = analyser;
    }
    if (audioContextRef.current.state === "suspended") {
      // 중단된 AudioContext 활성화
      await audioContextRef.current.resume();
    }
  };

  const getFrequencyData = () => {
    // TODO: 주파수별 크기 추출
    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;
    // 1. 두 객체가 존재하는지 확인
    if (!analyser || !dataArray) return;
    // 2. getByteFrequencyData() 호출. 전달받은 dataArray의 내부 값을 직접 변경하는 방식이므로 배열을 별도로 반환해야 함.
    analyser.getByteFrequencyData(dataArray);
    // 3. 갱신된 배열 반환
    return dataArray;
  };
  const getTimeDomainData = useCallback(() => {
    const analyser = analyserRef.current;
    const dataArray = timeDomainDataRef.current;
    if (!analyser || !dataArray) return;

    analyser.getByteTimeDomainData(dataArray);

    return dataArray;
  }, []);
  const getIsPlaying = useCallback(() => {
    const audio = audioRef.current;

    return audio ? !audio.paused && !audio.ended : false;
  }, [audioRef]);
  useEffect(() => {
    return () => {
      // TODO: 생성한 리소스 정리
      // 컨텍스트로 연결 해제
      sourceRef.current?.disconnect();
      analyserRef.current?.disconnect();

      const context = audioContextRef.current;

      if (context && context.state !== "closed") {
        void context.close().catch(console.error);
      }

      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      audioContextRef.current = null;
      sourceRef.current = null;
      analyserRef.current = null;
      dataArrayRef.current = null;
      timeDomainDataRef.current = null;
    };
  }, []);

  return {
    initialize,
    getFrequencyData,
    getTimeDomainData,
    getIsPlaying,
  };
}
