import { Film, Scissors, CheckCircle2 } from "lucide-react";

// Small presentational card — styled like a film-reel counter,
// with a large monospaced "readout" number.
function StatCard({ label, value, icon: Icon, accentClass }) {
  return (
    <div className="bg-surface border border-line rounded-xl p-5 flex items-center justify-between">
      <div>
        <p className="text-muted text-xs font-mono uppercase tracking-wider mb-2">
          {label}
        </p>
        <p className="font-mono text-4xl font-semibold text-ink">{value}</p>
      </div>
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center bg-base border border-line ${accentClass}`}
      >
        <Icon size={22} strokeWidth={2} />
      </div>
    </div>
  );
}

export default function StatsCards({ campaigns }) {
  const total = campaigns.length;
  const activeEdits = campaigns.filter((c) => c.status === "In Editing").length;
  const completed = campaigns.filter((c) => c.status === "Completed").length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        label="Total Campaigns"
        value={total}
        icon={Film}
        accentClass="text-planning"
      />
      <StatCard
        label="Active Edits"
        value={activeEdits}
        icon={Scissors}
        accentClass="text-editing"
      />
      <StatCard
        label="Completed Projects"
        value={completed}
        icon={CheckCircle2}
        accentClass="text-completed"
      />
    </div>
  );
}
