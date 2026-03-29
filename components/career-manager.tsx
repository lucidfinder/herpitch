"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type CareerManagerProps = {
  playerId: number;
  entries: {
    id: number;
    club: string;
    season: string;
    goals: number;
    assists: number;
  }[];
};

export function CareerManager({ playerId, entries }: CareerManagerProps) {
  const router = useRouter();
  const [club, setClub] = useState("");
  const [season, setSeason] = useState("");
  const [goals, setGoals] = useState("0");
  const [assists, setAssists] = useState("0");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingClub, setEditingClub] = useState("");
  const [editingSeason, setEditingSeason] = useState("");
  const [editingGoals, setEditingGoals] = useState("0");
  const [editingAssists, setEditingAssists] = useState("0");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    const response = await fetch(`/api/players/${playerId}/career`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        club,
        season,
        goals: Number(goals),
        assists: Number(assists)
      })
    });

    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(data.error ?? "Could not add career entry.");
      setIsSaving(false);
      return;
    }

    setClub("");
    setSeason("");
    setGoals("0");
    setAssists("0");
    setMessage("Career entry added.");
    setIsSaving(false);
    router.refresh();
  }

  async function saveEdit() {
    if (editingId === null) {
      return;
    }

    const response = await fetch(`/api/players/${playerId}/career/${editingId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        club: editingClub,
        season: editingSeason,
        goals: Number(editingGoals),
        assists: Number(editingAssists)
      })
    });

    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(data.error ?? "Could not update career entry.");
      return;
    }

    setEditingId(null);
    setEditingClub("");
    setEditingSeason("");
    setEditingGoals("0");
    setEditingAssists("0");
    setMessage("Career entry updated.");
    router.refresh();
  }

  async function deleteEntry(careerId: number) {
    const response = await fetch(`/api/players/${playerId}/career/${careerId}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      setMessage("Could not remove career entry.");
      return;
    }

    router.refresh();
  }

  return (
    <div className="space-y-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
      <div>
        <h2 className="text-lg font-semibold text-ink">Manage career</h2>
        <p className="mt-1 text-sm text-slate-600">
          Add previous clubs, seasons, goals, and assists, or update entries inline.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-[1.1fr_1.8fr_auto] md:items-end">
        <label className="space-y-2 text-sm font-medium text-ink">
          Club
          <input
            value={club}
            onChange={(event) => setClub(event.target.value)}
            placeholder="Club name"
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-2 text-sm font-medium text-ink">
            Season
            <input
              value={season}
              onChange={(event) => setSeason(event.target.value)}
              placeholder="Season"
              className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
            />
          </label>
          <label className="space-y-2 text-sm font-medium text-ink">
            Goals
            <input
              type="number"
              min={0}
              value={goals}
              onChange={(event) => setGoals(event.target.value)}
              placeholder="0"
              className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
            />
          </label>
          <label className="space-y-2 text-sm font-medium text-ink">
            Assists
            <input
              type="number"
              min={0}
              value={assists}
              onChange={(event) => setAssists(event.target.value)}
              placeholder="0"
              className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={isSaving}
          className="h-11 rounded-2xl bg-ink px-6 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
        >
          {isSaving ? "Adding..." : "Add entry"}
        </button>
      </form>
      {entries.length > 0 ? (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="rounded-2xl bg-field px-4 py-3">
              {editingId === entry.id ? (
                <div className="grid gap-3 md:grid-cols-[1.1fr_1.8fr_auto_auto]">
                  <input
                    value={editingClub}
                    onChange={(event) => setEditingClub(event.target.value)}
                    className="h-11 rounded-2xl border border-transparent bg-white px-4 outline-none focus:border-accent"
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      value={editingSeason}
                      onChange={(event) => setEditingSeason(event.target.value)}
                      className="h-11 rounded-2xl border border-transparent bg-white px-4 outline-none focus:border-accent"
                    />
                    <input
                      type="number"
                      min={0}
                      value={editingGoals}
                      onChange={(event) => setEditingGoals(event.target.value)}
                      className="h-11 rounded-2xl border border-transparent bg-white px-4 outline-none focus:border-accent"
                    />
                    <input
                      type="number"
                      min={0}
                      value={editingAssists}
                      onChange={(event) => setEditingAssists(event.target.value)}
                      className="h-11 rounded-2xl border border-transparent bg-white px-4 outline-none focus:border-accent"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={saveEdit}
                    className="rounded-xl bg-ink px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setEditingClub("");
                      setEditingSeason("");
                      setEditingGoals("0");
                      setEditingAssists("0");
                    }}
                    className="rounded-xl border border-line px-3 py-2 text-sm font-medium text-ink transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-ink">{entry.club}</p>
                    <p className="text-sm text-slate-500">
                      {entry.season} | {entry.goals} goals | {entry.assists} assists
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(entry.id);
                        setEditingClub(entry.club);
                        setEditingSeason(entry.season);
                        setEditingGoals(String(entry.goals));
                        setEditingAssists(String(entry.assists));
                        setMessage("");
                      }}
                      className="rounded-xl border border-line px-3 py-2 text-sm font-medium text-ink transition hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      className="rounded-xl border border-red-200 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : null}
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </div>
  );
}
