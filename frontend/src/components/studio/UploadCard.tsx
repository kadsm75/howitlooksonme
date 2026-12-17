import { useImageUpload } from '../../hooks/useImageUpload';
import { ACCEPT_STRING } from '../../constants';

interface UploadCardProps {
  label: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
}

export default function UploadCard({ label, file, onFileChange, disabled }: UploadCardProps) {
  const {
    preview,
    isDragOver,
    error,
    fileInputRef,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileSelect,
    handleClear,
    triggerFileDialog,
  } = useImageUpload(file, onFileChange);

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink">
        {label}
      </h3>

      <div
        className={`relative aspect-[3/4] overflow-hidden rounded-sm border transition-colors ${
          isDragOver
            ? 'border-brand-cyan border-dashed bg-brand-cyan/5'
            : preview
              ? 'border-border'
              : 'border-border bg-surface'
        } ${disabled ? 'pointer-events-none opacity-60' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {preview ? (
          <>
            <img
              src={preview}
              alt={file?.name ?? 'Preview'}
              className="h-full w-full object-cover"
            />
            <button
              onClick={handleClear}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white shadow-md transition-transform hover:scale-110"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </>
        ) : (
          <button
            onClick={triggerFileDialog}
            className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted"
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-border-dark">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <span className="text-sm font-semibold text-ink">
              Drag & drop or click to upload
            </span>
            <span className="text-xs">JPG, PNG, or WEBP</span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPT_STRING}
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-red-600">{error}</p>
      )}
      {file && !error && (
        <p className="mt-1.5 truncate text-xs text-muted">{file.name}</p>
      )}
    </div>
  );
}
