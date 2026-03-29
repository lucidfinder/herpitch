import Link from "next/link";

type PlayerTableProps = {
  players: {
    id: number;
    name: string;
    club: string;
    league: string;
    position: string;
    playerPhoto: string | null;
    clubLogo: string | null;
    isRetired: boolean;
    stats: {
      matches: number;
      goals: number;
      assists: number;
    } | null;
  }[];
};

export function PlayerTable({ players }: PlayerTableProps) {
  if (players.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center shadow-card">
        <h2 className="text-lg font-semibold text-ink">No players found</h2>
        <p className="mt-2 text-sm text-slate-600">
          Try a different search term or clear the club filter.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      <div className="hidden grid-cols-[1.6fr_1.2fr_1fr_0.8fr] gap-4 border-b border-line px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 md:grid">
        <span>Player</span>
        <span>Club</span>
        <span>Position</span>
        <span>Matches</span>
      </div>
      <div className="divide-y divide-line">
        {players.map((player) => (
          <Link
            key={player.id}
            href={`/players/${player.id}`}
            className="grid gap-2 px-5 py-4 transition hover:bg-slate-50 md:grid-cols-[1.6fr_1.2fr_1fr_0.8fr] md:items-center md:px-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-2xl bg-field">
                {player.playerPhoto ? (
                  <img
                    src={player.playerPhoto}
                    alt={player.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-slate-500">
                    {player.name.slice(0, 1)}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-ink">{player.name}</p>
                    {player.isRetired ? (
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">
                        Retired
                      </span>
                    ) : (
                      <span className="rounded-full bg-accentSoft px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 md:hidden">
                    {player.club} | {player.league}
                  </p>
                </div>
              </div>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              {player.clubLogo ? (
                <img
                  src={player.clubLogo}
                  alt={`${player.club} logo`}
                  className="h-8 w-8 rounded-full border border-line bg-white object-contain p-1"
                />
              ) : null}
              <div>
                <p className="text-sm text-slate-600">{player.club}</p>
                <p className="text-xs text-slate-500">{player.league}</p>
              </div>
            </div>
            <p className="text-sm text-slate-600">{player.position}</p>
            <p className="text-sm text-slate-500">{player.stats?.matches ?? 0} matches</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
