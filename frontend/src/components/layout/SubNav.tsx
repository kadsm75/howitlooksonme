export default function SubNav() {
  return (
    <div className="border-b border-[#EAEAEA] bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center gap-8 px-6">
        <button className="border-b-2 border-ink py-3 text-xs font-semibold uppercase tracking-wider text-ink">
          Try-On Studio
        </button>
        <button className="border-b-2 border-transparent py-3 text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-ink">
          Guidelines
        </button>
      </div>
    </div>
  );
}
