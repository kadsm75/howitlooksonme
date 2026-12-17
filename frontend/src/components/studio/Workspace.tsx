import type { AppStatus } from '../../types';
import UploadCard from './UploadCard';
import ResultCard from './ResultCard';

interface WorkspaceProps {
  image1: File | null;
  image2: File | null;
  onImage1Change: (file: File | null) => void;
  onImage2Change: (file: File | null) => void;
  status: AppStatus;
  resultUrl: string | null;
  errorMessage: string | null;
  onDownload: () => void;
  onRetry: () => void;
  inputsDisabled: boolean;
}

export default function Workspace({
  image1,
  image2,
  onImage1Change,
  onImage2Change,
  status,
  resultUrl,
  errorMessage,
  onDownload,
  onRetry,
  inputsDisabled,
}: WorkspaceProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <UploadCard
        label="Image 1 — Person"
        file={image1}
        onFileChange={onImage1Change}
        disabled={inputsDisabled}
      />
      <UploadCard
        label="Image 2 — Clothing"
        file={image2}
        onFileChange={onImage2Change}
        disabled={inputsDisabled}
      />
      <ResultCard
        status={status}
        resultUrl={resultUrl}
        errorMessage={errorMessage}
        onDownload={onDownload}
        onRetry={onRetry}
      />
    </div>
  );
}
