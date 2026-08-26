// Realistic seed data shown the very first time the app runs
// (i.e. when localStorage has nothing saved yet).
// Each campaign uses a "REEL-xxx" id to match the film/editing theme.

export const initialCampaigns = [
  {
    id: "REEL-001",
    title: "Nike Air Max — Launch Reel",
    client: "Nike India",
    category: "Reels / Shorts",
    status: "In Editing",
    deadline: "2026-09-05",
    createdAt: "2026-08-10T09:00:00.000Z",
  },
  {
    id: "REEL-002",
    title: "Zomato Monsoon Campaign",
    client: "Zomato",
    category: "Commercial",
    status: "Planning",
    deadline: "2026-09-20",
    createdAt: "2026-08-15T11:30:00.000Z",
  },
  {
    id: "REEL-003",
    title: "TechCrunch Disrupt — Recap Video",
    client: "TechCrunch",
    category: "Video Production",
    status: "Completed",
    deadline: "2026-08-01",
    createdAt: "2026-07-20T14:00:00.000Z",
  },
];
