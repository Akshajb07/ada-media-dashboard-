import { Lightbulb, Scissors, CheckCircle2 } from "lucide-react";

// Central place that maps a status string to its color + icon.
// Imported by both the card and the inline status-changer so the
// two never fall out of sync visually.
export const STATUS_STYLES = {
  Planning: {
    text: "text-planning",
    bg: "bg-planning/10",
    ring: "ring-planning/30",
    icon: Lightbulb,
  },
  "In Editing": {
    text: "text-editing",
    bg: "bg-editing/10",
    ring: "ring-editing/30",
    icon: Scissors,
  },
  Completed: {
    text: "text-completed",
    bg: "bg-completed/10",
    ring: "ring-completed/30",
    icon: CheckCircle2,
  },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.Planning;
  const Icon = style.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${style.bg} ${style.text} ${style.ring}`}
    >
      <Icon size={13} strokeWidth={2.5} />
      {status}
    </span>
  );
}
