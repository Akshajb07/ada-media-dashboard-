import { Clapperboard } from "lucide-react";

export default function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-surface border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-base border border-line flex items-center justify-center">
            <Clapperboard className="text-rec" size={22} strokeWidth={2} />
          </div>
          <div>
            <h1 className="font-display text-3xl tracking-wide text-ink leading-none">
              ADA PRODUCTIONS
            </h1>
            <p className="font-mono text-xs text-muted mt-1 tracking-wide">
              Internal Campaign &amp; Media Asset Tracker
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-base border border-line px-3 py-1.5">
          <span className="w-2 h-2 rounded-full bg-rec animate-pulse-rec" />
          <span className="font-mono text-xs text-muted">{today}</span>
        </div>
      </div>
      {/* Signature film-strip divider */}
      <div className="sprocket-strip" />
    </header>
  );
}
