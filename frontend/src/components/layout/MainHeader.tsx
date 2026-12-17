interface MainHeaderProps {
  statusText: string;
  onReset: () => void;
}

export default function MainHeader({ statusText, onReset }: MainHeaderProps) {
  return (
    <div className="bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4">
        <h1 className="text-xl font-light tracking-[0.28em] text-ink">
          MY LOOK
        </h1>

        <div className="hidden items-center gap-2 rounded-full border border-border-dark px-5 py-2 md:flex">
          <span className="text-sm text-muted">{statusText}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
          </span>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-surface"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 4v6h6"/>
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
          </svg>
          Reset
        </button>
      </div>
    </div>
  );
}
