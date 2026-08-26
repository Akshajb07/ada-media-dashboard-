import { Clapperboard } from "lucide-react";
import CampaignCard from "./CampaignCard";

export default function CampaignGrid({ campaigns, onDelete, onStatusChange }) {
  if (campaigns.length === 0) {
    return (
      <div className="bg-surface border border-dashed border-line rounded-xl py-16 flex flex-col items-center justify-center text-center px-6">
        <Clapperboard className="text-muted mb-3" size={32} />
        <p className="text-ink font-semibold">No footage logged yet.</p>
        <p className="text-muted text-sm mt-1 max-w-sm">
          Add your first campaign above to start tracking it through the
          production pipeline.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {campaigns.map((campaign) => (
        <CampaignCard
          key={campaign.id}
          campaign={campaign}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
