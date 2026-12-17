interface GenerateButtonProps {
  disabled: boolean;
  loading: boolean;
  onClick: () => void;
}

export default function GenerateButton({ disabled, loading, onClick }: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-full px-10 py-3.5 text-sm font-semibold uppercase tracking-wider transition-colors ${
        disabled
          ? 'cursor-not-allowed bg-[#D4D4D4] text-[#888]'
          : 'bg-ink text-white hover:bg-[#222]'
      }`}
    >
      {loading && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      )}
      {loading ? 'Generating…' : 'Generate Look'}
    </button>
  );
}
