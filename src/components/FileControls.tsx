import { memo } from "react";

const FileControls = memo(function FileControls({
  loading,
  handleFileChange,
}: {
  loading: boolean;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <>
      <input type="file" accept="audio/*" onChange={handleFileChange} />
      {loading && <p>Loading...</p>}
    </>
  );
});

export default FileControls;
