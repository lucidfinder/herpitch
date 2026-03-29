"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

type PlayerFiltersProps = {
  clubs: string[];
  positions: string[];
  initialSearch: string;
  initialClub: string;
  initialPosition: string;
  initialStatus: string;
};

export function PlayerFilters({
  clubs,
  positions,
  initialSearch,
  initialClub,
  initialPosition,
  initialStatus
}: PlayerFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(initialSearch);
  const [club, setClub] = useState(initialClub);
  const [position, setPosition] = useState(initialPosition);
  const [status, setStatus] = useState(initialStatus);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }

    if (club) {
      params.set("club", club);
    } else {
      params.delete("club");
    }

    if (position) {
      params.set("position", position);
    } else {
      params.delete("position");
    }

    if (status) {
      params.set("status", status);
    } else {
      params.delete("status");
    }

    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  }

  function handleReset() {
    setSearch("");
    setClub("");
    setPosition("");
    setStatus("");
    router.push("/");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-3xl border border-line bg-white p-4 shadow-card md:grid-cols-[1.5fr_1fr_1fr_1fr_auto_auto]"
    >
      <input
        suppressHydrationWarning
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by player name"
        className="h-11 rounded-2xl border border-transparent bg-field px-4 text-sm text-ink outline-none transition focus:border-accent"
      />
      <select
        suppressHydrationWarning
        value={club}
        onChange={(event) => setClub(event.target.value)}
        className="h-11 rounded-2xl border border-transparent bg-field px-4 text-sm text-ink outline-none transition focus:border-accent"
      >
        <option value="">All clubs</option>
        {clubs.map((clubName) => (
          <option key={clubName} value={clubName}>
            {clubName}
          </option>
        ))}
      </select>
      <select
        suppressHydrationWarning
        value={position}
        onChange={(event) => setPosition(event.target.value)}
        className="h-11 rounded-2xl border border-transparent bg-field px-4 text-sm text-ink outline-none transition focus:border-accent"
      >
        <option value="">All positions</option>
        {positions.map((positionName) => (
          <option key={positionName} value={positionName}>
            {positionName}
          </option>
        ))}
      </select>
      <select
        suppressHydrationWarning
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        className="h-11 rounded-2xl border border-transparent bg-field px-4 text-sm text-ink outline-none transition focus:border-accent"
      >
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="retired">Retired</option>
      </select>
      <button
        suppressHydrationWarning
        type="submit"
        className="h-11 rounded-2xl bg-ink px-5 text-sm font-medium text-white"
      >
        Apply
      </button>
      <button
        suppressHydrationWarning
        type="button"
        onClick={handleReset}
        className="h-11 rounded-2xl border border-line px-5 text-sm font-medium text-ink"
      >
        Reset
      </button>
    </form>
  );
}
