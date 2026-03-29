import Link from "next/link";
import { PlayerFilters } from "@/components/player-filters";
import { PlayerTable } from "@/components/player-table";
import { getClubs, getPlayers, getPositions } from "@/lib/queries";

type HomePageProps = {
  searchParams: Promise<{
    search?: string;
    club?: string;
    position?: string;
    status?: string;
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const club = params.club ?? "";
  const position = params.position ?? "";
  const status = params.status ?? "";

  const [clubs, positions, players] = await Promise.all([
    getClubs(),
    getPositions(),
    getPlayers(search, club, position, status)
  ]);

  return (
    <main className="space-y-6">
      <section className="grid gap-6 rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <span className="inline-flex w-fit rounded-full border border-red-100 bg-accentSoft px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Indian women's football
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[0.95] text-ink sm:text-5xl">
            Follow the journeys of Indian women footballers, from local leagues to global clubs.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Build a living player directory with photos, clubs, leagues, and simple stats. Add new names, update careers, and keep track of where India's footballers are playing now.
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-line bg-[linear-gradient(180deg,#ffffff, #f8fafc)] p-5">
          <p className="text-sm font-medium text-slate-500">Current database</p>
          <p className="mt-3 text-5xl font-semibold tracking-[-0.05em] text-ink">{players.length}</p>
          <p className="mt-2 text-sm text-slate-600">
            player profiles ready to explore and expand
          </p>
          <Link
            href="/players/new"
            className="mt-6 inline-flex rounded-2xl bg-ink px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
          >
            Add a player
          </Link>
        </div>
      </section>

      <PlayerFilters
        clubs={clubs}
        positions={positions}
        initialSearch={search}
        initialClub={club}
        initialPosition={position}
        initialStatus={status}
      />
      <PlayerTable players={players} />
    </main>
  );
}
