"use client";

import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";

const initialState = {
  name: "",
  age: "",
  state: "",
  position: "",
  preferredLeg: "",
  club: "",
  league: "",
  createdBy: "",
  playerPhoto: "",
  clubLogo: "",
  bio: "",
  instagram: "",
  xLink: "",
  clubProfile: "",
  isRetired: false
};

export function AddPlayerForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialState);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleImageUpload(
    event: ChangeEvent<HTMLInputElement>,
    field: "playerPhoto" | "clubLogo"
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      setValues((current) => ({ ...current, [field]: "" }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setValues((current) => ({
        ...current,
        [field]: typeof reader.result === "string" ? reader.result : ""
      }));
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");

    const response = await fetch("/api/players", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...values,
        age: Number(values.age)
      })
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setError(data.error ?? "Could not create player.");
      setIsSaving(false);
      return;
    }

    const data = (await response.json()) as { id: number };
    router.push(`/players/${data.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-line bg-white p-6 shadow-card">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-ink">
          Name
          <input
            required
            value={values.name}
            onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Age
          <input
            required
            type="number"
            min={14}
            max={45}
            value={values.age}
            onChange={(event) => setValues((current) => ({ ...current, age: event.target.value }))}
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Position
          <input
            required
            value={values.position}
            onChange={(event) => setValues((current) => ({ ...current, position: event.target.value }))}
            placeholder="Forward, Midfielder, Defender..."
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          State
          <input
            value={values.state}
            onChange={(event) => setValues((current) => ({ ...current, state: event.target.value }))}
            placeholder="State or region"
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
        <label className="space-y-2 text-sm font-medium text-ink">
          Current club
          <input
            required
            value={values.club}
            onChange={(event) => setValues((current) => ({ ...current, club: event.target.value }))}
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          League
          <input
            required
            value={values.league}
            onChange={(event) => setValues((current) => ({ ...current, league: event.target.value }))}
            placeholder="League or country context"
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Username
          <input
            required
            value={values.createdBy}
            onChange={(event) =>
              setValues((current) => ({ ...current, createdBy: event.target.value }))
            }
            placeholder="Who is adding this player?"
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
      </div>
      <div className="grid gap-4">
        <label className="space-y-2 text-sm font-medium text-ink">
          Bio
          <textarea
            rows={4}
            value={values.bio}
            onChange={(event) => setValues((current) => ({ ...current, bio: event.target.value }))}
            placeholder="Short profile summary, style of play, achievements, or current context"
            className="w-full rounded-2xl border border-transparent bg-field px-4 py-3 outline-none focus:border-accent"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-2 text-sm font-medium text-ink">
          Instagram link
          <input
            value={values.instagram}
            onChange={(event) =>
              setValues((current) => ({ ...current, instagram: event.target.value }))
            }
            placeholder="https://instagram.com/..."
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          X / Twitter link
          <input
            value={values.xLink}
            onChange={(event) => setValues((current) => ({ ...current, xLink: event.target.value }))}
            placeholder="https://x.com/..."
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Club profile link
          <input
            value={values.clubProfile}
            onChange={(event) =>
              setValues((current) => ({ ...current, clubProfile: event.target.value }))
            }
            placeholder="Official club page"
            className="h-11 w-full rounded-2xl border border-transparent bg-field px-4 outline-none focus:border-accent"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-ink">
          Player photo
          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleImageUpload(event, "playerPhoto")}
            className="block w-full rounded-2xl border border-line bg-field px-4 py-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-ink">
          Current club logo
          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleImageUpload(event, "clubLogo")}
            className="block w-full rounded-2xl border border-line bg-field px-4 py-3 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-field p-4">
          <p className="text-sm font-medium text-ink">Player photo preview</p>
          {values.playerPhoto ? (
            <img
              src={values.playerPhoto}
              alt="Player preview"
              className="mt-3 h-40 w-full rounded-2xl object-cover"
            />
          ) : (
            <p className="mt-3 text-sm text-slate-500">No player photo uploaded yet.</p>
          )}
        </div>
        <div className="rounded-3xl border border-line bg-field p-4">
          <p className="text-sm font-medium text-ink">Club logo preview</p>
          {values.clubLogo ? (
            <img
              src={values.clubLogo}
              alt="Club logo preview"
              className="mt-3 h-40 w-full rounded-2xl object-contain bg-white p-4"
            />
          ) : (
            <p className="mt-3 text-sm text-slate-500">No club logo uploaded yet.</p>
          )}
        </div>
      </div>
      <label className="flex items-center gap-3 rounded-2xl border border-line bg-field px-4 py-3 text-sm font-medium text-ink">
        <input
          type="checkbox"
          checked={values.isRetired}
          onChange={(event) =>
            setValues((current) => ({ ...current, isRetired: event.target.checked }))
          }
          className="h-4 w-4 rounded border-line text-accent focus:ring-accent"
        />
        Mark player as retired
      </label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={isSaving}
        className="h-11 rounded-2xl bg-ink px-5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Create player"}
      </button>
    </form>
  );
}
