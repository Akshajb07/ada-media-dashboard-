import { useEffect, useState } from "react";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import CampaignForm from "./components/CampaignForm";
import CampaignGrid from "./components/CampaignGrid";
import { initialCampaigns } from "./data/initialData";
import { loadCampaigns, saveCampaigns } from "./utils/storage";

// Generates the next "REEL-00X" id based on what's already in the list,
// so ids stay unique and sequential even after deletions.
function getNextId(campaigns) {
  const highest = campaigns.reduce((max, c) => {
    const match = /^REEL-(\d+)$/.exec(c.id);
    const num = match ? parseInt(match[1], 10) : 0;
    return Math.max(max, num);
  }, 0);
  return `REEL-${String(highest + 1).padStart(3, "0")}`;
}

export default function App() {
  // Lazy initializer: runs once, reading localStorage (or falling back
  // to the seed data) *before* the first render — avoids a flash of
  // empty state on load.
  const [campaigns, setCampaigns] = useState(() => {
    const saved = loadCampaigns();
    return saved ?? initialCampaigns;
  });

  // Whenever campaigns change (add, delete, status update), persist them.
  useEffect(() => {
    saveCampaigns(campaigns);
  }, [campaigns]);

  function handleAddCampaign(newCampaignData) {
    const newCampaign = {
      ...newCampaignData,
      id: getNextId(campaigns),
      createdAt: new Date().toISOString(),
    };
    // Newest campaign appears first.
    setCampaigns((prev) => [newCampaign, ...prev]);
  }

  function handleDeleteCampaign(id) {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  }

  function handleStatusChange(id, newStatus) {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  }

  return (
    <div className="min-h-screen bg-base">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-8">
        <StatsCards campaigns={campaigns} />
        <CampaignForm onAddCampaign={handleAddCampaign} />

        <div>
          <h2 className="font-display text-2xl tracking-wide text-ink mb-4">
            ALL CAMPAIGNS
          </h2>
          <CampaignGrid
            campaigns={campaigns}
            onDelete={handleDeleteCampaign}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>

      <footer className="text-center text-muted text-xs font-mono py-8">
        ADA Productions — internal tool · data stored locally in this browser
      </footer>
    </div>
  );
}
