import Link from "next/link";
import { notFound } from "next/navigation";
import { Globe, Instagram, Twitter } from "lucide-react";
import { CareerManager } from "@/components/career-manager";
import { EditPlayerDetailsForm } from "@/components/edit-player-details-form";
import { EditStatsForm } from "@/components/edit-stats-form";
import { PlayerStatusActions } from "@/components/player-status-actions";
import { getPlayer } from "@/lib/queries";

type PlayerEditPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function DetailCard({
  label,
  value
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-card">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-3 text-lg font-semibold text-ink">{value}</p>
    </div>
  );
}

function SocialLink({
  href,
  label,
  icon
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-slate-50"
    >
      <span className="text-slate-500">{icon}</span>
      {label}
    </a>
  );
}

export default async function PlayerEditPage({ params }: PlayerEditPageProps) {
  const resolved = await params;
  const player = await getPlayer(Number(resolved.id));

  if (!player) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <div className="flex justify-end">
        <Link
          href={`/players/${player.id}`}
          className="rounded-2xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-slate-50"
        >
          Back to static details
        </Link>
      </div>
      <section className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-card backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
            Editable player profile
          </p>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
              player.isRetired
                ? "bg-slate-100 text-slate-700"
                : "bg-accentSoft text-accent"
            }`}
          >
            {player.isRetired ? "Retired" : "Active"}
          </span>
        </div>
        <div className="mt-4 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-field">
              {player.playerPhoto ? (
                <img
                  src={player.playerPhoto}
                  alt={player.name}
                  className="h-full min-h-[220px] w-full object-cover"
                />
              ) : (
                <div className="flex min-h-[220px] items-center justify-center text-5xl font-semibold text-slate-400">
                  {player.name.slice(0, 1)}
                </div>
              )}
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-ink">{player.name}</h1>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-field px-4 py-3">
                {player.clubLogo ? (
                  <img
                    src={player.clubLogo}
                    alt={`${player.club} logo`}
                    className="h-12 w-12 rounded-full border border-line bg-white object-contain p-1.5"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Club
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Currently playing
                  </p>
                  <p className="text-base font-semibold text-ink">{player.club}</p>
                  <p className="text-sm text-slate-500">{player.league}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <DetailCard label="Age" value={player.age} />
          <DetailCard label="State" value={player.state ?? "Not added"} />
          <DetailCard label="Position" value={player.position} />
          <DetailCard label="Preferred leg" value={player.preferredLeg ?? "Not added"} />
          <DetailCard label="Current club" value={player.club} />
          <DetailCard label="League" value={player.league} />
          <DetailCard label="Added by" value={player.createdBy} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-ink">Bio</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {player.bio ?? "No player bio has been added yet."}
            </p>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-ink">Social links</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {player.instagram ? (
                <SocialLink href={player.instagram} label="Instagram" icon={<Instagram size={16} />} />
              ) : null}
              {player.xLink ? (
                <SocialLink href={player.xLink} label="X / Twitter" icon={<Twitter size={16} />} />
              ) : null}
              {player.clubProfile ? (
                <SocialLink href={player.clubProfile} label="Club profile" icon={<Globe size={16} />} />
              ) : null}
              {!player.instagram && !player.xLink && !player.clubProfile ? (
                <p className="text-sm text-slate-600">No social links added yet.</p>
              ) : null}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-ink">Stats</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <DetailCard label="Matches" value={player.stats?.matches ?? 0} />
              <DetailCard label="Goals" value={player.stats?.goals ?? 0} />
              <DetailCard label="Assists" value={player.stats?.assists ?? 0} />
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-ink">Career</h2>
            {player.career.length > 0 ? (
              <div className="mt-5 space-y-3">
                {player.career.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between rounded-2xl bg-field px-4 py-3 text-sm"
                  >
                    <div>
                      <span className="font-medium text-ink">{entry.club}</span>
                      <p className="text-xs text-slate-500">
                        {entry.goals} goals | {entry.assists} assists
                      </p>
                    </div>
                    <span className="text-slate-500">{entry.season}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-600">
                No career history has been added for this player yet.
              </p>
            )}
          </div>

          <CareerManager
            playerId={player.id}
            entries={player.career.map((entry) => ({
              id: entry.id,
              club: entry.club,
              season: entry.season,
              goals: entry.goals,
              assists: entry.assists
            }))}
          />
        </div>

        <div className="space-y-6">
          <EditPlayerDetailsForm
            player={{
              id: player.id,
              name: player.name,
              age: player.age,
              state: player.state,
              position: player.position,
              preferredLeg: player.preferredLeg,
              club: player.club,
              league: player.league,
              playerPhoto: player.playerPhoto,
              clubLogo: player.clubLogo,
              bio: player.bio,
              instagram: player.instagram,
              xLink: player.xLink,
              clubProfile: player.clubProfile,
              createdBy: player.createdBy
            }}
          />
          <EditStatsForm
            playerId={player.id}
            initialStats={{
              matches: player.stats?.matches ?? 0,
              goals: player.stats?.goals ?? 0,
              assists: player.stats?.assists ?? 0
            }}
          />
        </div>
      </section>
      <PlayerStatusActions playerId={player.id} isRetired={player.isRetired} />
    </main>
  );
}
