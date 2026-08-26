import { Trash2, User, Tag, CalendarClock } from "lucide-react";
import StatusBadge from "./StatusBadge";

const STATUSES = ["Planning", "In Editing", "Completed"];

// NOTE: these are written out as full literal class names (not built with
// string concatenation) so Tailwind's content scanner can actually detect
// and generate them — dynamically-built class strings get silently purged.
const SPINE_COLOR = {
  Planning: "bg-planning",
  "In Editing": "bg-editing",
  Completed: "bg-completed",
};

function formatDeadline(dateStr) {
  if (!dateStr) return "—";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function CampaignCard({ campaign, onDelete, onStatusChange }) {
  const spineColor = SPINE_COLOR[campaign.status] ?? SPINE_COLOR.Planning;

  return (
    <div className="bg-surface border border-line rounded-xl overflow-hidden flex flex-col">
      {/* Colored spine — like a labeled tape/reel case, tinted per status */}
      <div className={`h-1.5 ${spineColor}`} />

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] text-muted tracking-wider">
              {campaign.id}
            </p>
            <h3 className="font-semibold text-ink text-lg leading-snug mt-0.5">
              {campaign.title}
            </h3>
          </div>
          <button
            onClick={() => onDelete(campaign.id)}
            aria-label={`Delete ${campaign.title}`}
            className="text-muted hover:text-rec transition-colors shrink-0 p-1.5 rounded-md hover:bg-rec/10"
          >
            <Trash2 size={17} />
          </button>
        </div>

        <div className="flex flex-col gap-1.5 text-sm text-muted">
          <div className="flex items-center gap-2">
            <User size={14} />
            <span>{campaign.client}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag size={14} />
            <span>{campaign.category}</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarClock size={14} />
            <span className="font-mono text-xs">
              {formatDeadline(campaign.deadline)}
            </span>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-line flex items-center justify-between gap-3">
          <StatusBadge status={campaign.status} />

          <select
            value={campaign.status}
            onChange={(e) => onStatusChange(campaign.id, e.target.value)}
            aria-label={`Change status for ${campaign.title}`}
            className="bg-base border border-line rounded-md text-xs font-mono text-ink px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-rec/40"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
