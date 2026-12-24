import { memo } from "react";
import Music from "../assets/Music";

const AudioTitle = memo(function AudioTitle({ file }: { file: File | null}) {
  return (
    <span id="audio-title">
      <Music />
      {file?.name}
    </span>
  );
});

export default AudioTitle;
