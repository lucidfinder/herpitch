"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type PlayerStatusActionsProps = {
  playerId: number;
  isRetired: boolean;
};

export function PlayerStatusActions({
  playerId,
  isRetired
}: PlayerStatusActionsProps) {
  const router = useRouter();
  const [isBusy, setIsBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function toggleRetired() {
    setIsBusy(true);
    setMessage("");

    const response = await fetch(`/api/players/${playerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        isRetired: !isRetired
      })
    });

    if (!response.ok) {
      setMessage("Could not update status.");
      setIsBusy(false);
      return;
    }

    setMessage(!isRetired ? "Player marked as retired." : "Player moved back to active.");
    setIsBusy(false);
    router.refresh();
  }

  async function deletePlayer() {
    const confirmed = window.confirm(
      "Delete this player? This will also remove the stats and career history."
    );

    if (!confirmed) {
      return;
    }

    setIsBusy(true);
    setMessage("");

    const response = await fetch(`/api/players/${playerId}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      setMessage("Could not delete player.");
      setIsBusy(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="space-y-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
      <div>
        <h2 className="text-lg font-semibold text-ink">Player actions</h2>
        <p className="mt-1 text-sm text-slate-600">
          Update the player status or remove the record completely.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={toggleRetired}
          disabled={isBusy}
          className="h-11 rounded-2xl bg-accent px-5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {isBusy ? "Working..." : isRetired ? "Mark as active" : "Mark as retired"}
        </button>
        <button
          type="button"
          onClick={deletePlayer}
          disabled={isBusy}
          className="h-11 rounded-2xl border border-red-200 px-5 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-60"
        >
          Delete player
        </button>
      </div>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </div>
  );
}
