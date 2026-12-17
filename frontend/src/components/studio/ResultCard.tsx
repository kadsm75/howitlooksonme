import type { AppStatus } from '../../types';

interface ResultCardProps {
  status: AppStatus;
  resultUrl: string | null;
  errorMessage: string | null;
  onDownload: () => void;
  onRetry: () => void;
}

export default function ResultCard({ status, resultUrl, errorMessage, onDownload, onRetry }: ResultCardProps) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink">
        Generated Result
      </h3>

      <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-border bg-surface">
        {status === 'idle' && (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-muted">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-border-dark">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span className="px-6 text-center text-sm">
              Your generated look will appear here
            </span>
          </div>
        )}

        {status === 'loading' && (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-[2px] border-border-dark border-t-ink" />
            <span className="text-sm text-muted">Generating your look…</span>
          </div>
        )}

        {status === 'success' && resultUrl && (
          <img
            src={resultUrl}
            alt="Generated look"
            className="h-full w-full object-contain"
          />
        )}

        {status === 'error' && (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p className="text-sm font-medium text-red-600">Generation failed</p>
            <p className="text-xs text-muted">{errorMessage}</p>
            <button
              onClick={onRetry}
              className="mt-1 rounded-full border border-ink px-5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {status === 'success' && resultUrl && (
        <button
          onClick={onDownload}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#222]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download Image
        </button>
      )}
    </div>
  );
}
