"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type EditPlayerDetailsFormProps = {
  player: {
    id: number;
    name: string;
    age: number;
    state: string | null;
    position: string;
    preferredLeg: string | null;
    club: string;
    league: string;
    playerPhoto: string | null;
    clubLogo: string | null;
    bio: string | null;
    instagram: string | null;
    xLink: string | null;
    clubProfile: string | null;
    createdBy: string;
  };
};

export function EditPlayerDetailsForm({ player }: EditPlayerDetailsFormProps) {
  const router = useRouter();
  const [values, setValues] = useState({
    name: player.name,
    age: String(player.age),
    state: player.state ?? "",
    position: player.position,
    preferredLeg: player.preferredLeg ?? "",
    club: player.club,
    league: player.league,
    createdBy: player.createdBy,
    playerPhoto: player.playerPhoto ?? "",
    clubLogo: player.clubLogo ?? "",
    bio: player.bio ?? "",
    instagram: player.instagram ?? "",
    xLink: player.xLink ?? "",
    clubProfile: player.clubProfile ?? ""
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleImageUpload(
    event: ChangeEvent<HTMLInputElement>,
    field: "playerPhoto" | "clubLogo"
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setValues((current) => ({
        ...current,
        [field]: typeof reader.result === "string" ? reader.result : current[field]
      }));
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    const response = await fetch(`/api/players/${player.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...values,
        age: Number(values.age)
      })
    });

    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setMessage(data.error ?? "Could not update player details.");
      setIsSaving(false);
      return;
    }

    setMessage("Player details updated.");
    setIsSaving(false);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
      <h2 className="text-lg font-semibold text-ink">Edit player details</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["name", "Name"],
          ["state", "State"],
          ["position", "Position"],
          ["club", "Current club"],
          ["league", "League"],
          ["createdBy", "Username"]
        ].map(([field, label]) => (
          <label key={field} className="space-y-2 text-sm font-medium text-ink">
            {label}
            <input
              value={values[field as keyof typeof values] as string}
              onChange={(event) =>
                setValues((current) => ({ ...current, [field]: event.target.value }))
              }
              className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
            />
          </label>
        ))}
        <label className="space-y-2 text-sm font-medium text-ink">
          Age
          <input
            type="number"
            min={14}
            max={45}
            value={values.age}
            onChange={(event) => setValues((current) => ({ ...current, age: event.target.value }))}
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Preferred leg
          <select
            value={values.preferredLeg}
            onChange={(event) =>
              setValues((current) => ({ ...current, preferredLeg: event.target.value }))
            }
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          >
            <option value="">Select preferred leg</option>
            <option value="Right">Right</option>
            <option value="Left">Left</option>
            <option value="Both">Both</option>
          </select>
        </label>
      </div>
      <label className="space-y-2 text-sm font-medium text-ink">
        Bio
        <textarea
          rows={4}
          value={values.bio}
          onChange={(event) => setValues((current) => ({ ...current, bio: event.target.value }))}
          className="w-full rounded-2xl border border-transparent bg-field px-4 py-3 outline-none focus:border-accent"
        />
      </label>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["instagram", "Instagram link"],
          ["xLink", "X / Twitter link"],
          ["clubProfile", "Club profile link"]
        ].map(([field, label]) => (
          <label key={field} className="space-y-2 text-sm font-medium text-ink">
            {label}
            <input
              value={values[field as keyof typeof values] as string}
              onChange={(event) =>
                setValues((current) => ({ ...current, [field]: event.target.value }))
              }
              className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
            />
          </label>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-ink">
          Replace player photo
          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleImageUpload(event, "playerPhoto")}
            className="block w-full rounded-2xl border border-line bg-field px-4 py-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Replace club logo
          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleImageUpload(event, "clubLogo")}
            className="block w-full rounded-2xl border border-line bg-field px-4 py-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
          />
        </label>
      </div>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
      <button
        type="submit"
        disabled={isSaving}
        className="h-11 rounded-2xl bg-ink px-5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Save details"}
      </button>
    </form>
  );
}
