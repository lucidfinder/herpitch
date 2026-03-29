"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type EditStatsFormProps = {
  playerId: number;
  initialStats: {
    matches: number;
    goals: number;
    assists: number;
  };
};

export function EditStatsForm({ playerId, initialStats }: EditStatsFormProps) {
  const router = useRouter();
  const [values, setValues] = useState({
    matches: String(initialStats.matches),
    goals: String(initialStats.goals),
    assists: String(initialStats.assists)
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    const response = await fetch(`/api/players/${playerId}/stats`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        matches: Number(values.matches),
        goals: Number(values.goals),
        assists: Number(values.assists)
      })
    });

    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(data.error ?? "Could not update stats.");
      setIsSaving(false);
      return;
    }

    setMessage("Stats updated.");
    setIsSaving(false);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
      <h2 className="text-lg font-semibold text-ink">Edit stats</h2>
      <p className="text-sm text-slate-600">
        Keep the profile current with the latest appearance and contribution totals.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {(["matches", "goals", "assists"] as const).map((field) => (
          <label key={field} className="space-y-2 text-sm font-medium capitalize text-ink">
            {field}
            <input
              type="number"
              min={0}
              value={values[field]}
              onChange={(event) =>
                setValues((current) => ({ ...current, [field]: event.target.value }))
              }
              className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
            />
          </label>
        ))}
      </div>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
      <button
        type="submit"
        disabled={isSaving}
        className="h-11 rounded-2xl bg-pitch px-5 text-sm font-medium text-white transition hover:bg-emerald-900 disabled:opacity-60"
      >
        {isSaving ? "Updating..." : "Update stats"}
      </button>
    </form>
  );
}
