export default function UtilityStrip() {
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-1.5 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          </svg>
          AI Virtual Try-On · JPG, PNG, WEBP
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-brand-gold" />
          <span className="font-medium">n8n Workflow Connected</span>
        </span>
      </div>
    </div>
  );
}
