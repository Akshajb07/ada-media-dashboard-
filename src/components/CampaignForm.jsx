import { useState } from "react";
import { Plus } from "lucide-react";

const CATEGORIES = [
  "Video Production",
  "Reels / Shorts",
  "Commercial",
  "Motion Graphics",
];

const STATUSES = ["Planning", "In Editing", "Completed"];

const EMPTY_FORM = {
  title: "",
  client: "",
  category: CATEGORIES[0],
  status: STATUSES[0],
  deadline: "",
};

export default function CampaignForm({ onAddCampaign }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.client.trim() || !form.deadline) {
      setError("Title, client name, and deadline are required.");
      return;
    }

    onAddCampaign({
      title: form.title.trim(),
      client: form.client.trim(),
      category: form.category,
      status: form.status,
      deadline: form.deadline,
    });

    setForm(EMPTY_FORM);
    setError("");
  }

  return (
    <div className="bg-surface border border-line rounded-xl p-6">
      <h2 className="font-display text-2xl tracking-wide text-ink mb-4">
        LOG A NEW CAMPAIGN
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
            Campaign Title
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Diwali Festive Ad Series"
            className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-rec/40 focus:border-rec/60"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
            Client Name
          </label>
          <input
            type="text"
            name="client"
            value={form.client}
            onChange={handleChange}
            placeholder="e.g. Amul"
            className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-rec/40 focus:border-rec/60"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
            Deadline
          </label>
          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-ink focus:outline-none focus:ring-2 focus:ring-rec/40 focus:border-rec/60 [color-scheme:dark]"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-ink focus:outline-none focus:ring-2 focus:ring-rec/40 focus:border-rec/60"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
            Status
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-ink focus:outline-none focus:ring-2 focus:ring-rec/40 focus:border-rec/60"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="md:col-span-2 text-sm text-rec font-medium">{error}</p>
        )}

        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-rec hover:bg-rec/90 transition-colors text-white font-semibold text-sm px-5 py-2.5 rounded-lg"
          >
            <Plus size={16} strokeWidth={2.5} />
            Add Campaign
          </button>
        </div>
      </form>
    </div>
  );
}
