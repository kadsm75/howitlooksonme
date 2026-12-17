import { useState, useCallback, useEffect } from 'react';
import type { AppStatus } from './types';
import { generateLook } from './services/api';
import UtilityStrip from './components/layout/UtilityStrip';
import MainHeader from './components/layout/MainHeader';
import SubNav from './components/layout/SubNav';
import HeroStrip from './components/layout/HeroStrip';
import Workspace from './components/studio/Workspace';
import GenerateButton from './components/studio/GenerateButton';

function getStatusText(status: AppStatus, image1: File | null, image2: File | null): string {
  if (status === 'loading') return 'Generating your look…';
  if (status === 'success') return 'Look generated successfully';
  if (status === 'error') return 'Generation failed — try again';
  if (!image1 && !image2) return 'Upload a person and garment to generate';
  if (!image1 || !image2) return 'Upload one more image to get started';
  return 'Ready to generate your look';
}

export default function App() {
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<AppStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isLoading = status === 'loading';
  const canGenerate = image1 !== null && image2 !== null && !isLoading;

  useEffect(() => {
    return () => {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [resultUrl]);

  const handleGenerate = useCallback(async () => {
    if (!image1 || !image2 || isLoading) return;

    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl(null);
    setErrorMessage(null);
    setStatus('loading');

    try {
      const url = await generateLook(image1, image2);
      setResultUrl(url);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred');
      setStatus('error');
    }
  }, [image1, image2, isLoading, resultUrl]);

  const handleDownload = useCallback(() => {
    if (!resultUrl) return;
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = 'generated-look.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [resultUrl]);

  const handleReset = useCallback(() => {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setImage1(null);
    setImage2(null);
    setResultUrl(null);
    setStatus('idle');
    setErrorMessage(null);
  }, [resultUrl]);

  const handleRetry = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  const statusText = getStatusText(status, image1, image2);

  return (
    <div className="min-h-screen bg-white font-sans">
      <UtilityStrip />
      <MainHeader statusText={statusText} onReset={handleReset} />
      <SubNav />
      <HeroStrip />

      <main className="mx-auto max-w-[1240px] px-6 py-8">
        <Workspace
          image1={image1}
          image2={image2}
          onImage1Change={setImage1}
          onImage2Change={setImage2}
          status={status}
          resultUrl={resultUrl}
          errorMessage={errorMessage}
          onDownload={handleDownload}
          onRetry={handleRetry}
          inputsDisabled={isLoading}
        />

        <div className="mt-8 flex justify-center">
          <GenerateButton
            disabled={!canGenerate}
            loading={isLoading}
            onClick={handleGenerate}
          />
        </div>
      </main>
    </div>
  );
}
