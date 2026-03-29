import { getTopContributors } from "@/lib/queries";

export default async function ContributorsPage() {
  const topContributors = await getTopContributors(12);

  return (
    <main className="space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card backdrop-blur-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Top contributors
            </p>
            <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Meet the people building this player archive.
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              This page highlights the usernames adding the most Indian women football player profiles to the database.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-line bg-[linear-gradient(180deg,#ffffff,#f8fafc)] px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Contributors listed
            </p>
            <p className="mt-2 text-4xl font-semibold tracking-tight text-ink">
              {topContributors.length}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-card backdrop-blur-xl">
        {topContributors.length > 0 ? (
          <div className="grid gap-4">
            {topContributors.map((contributor) => (
              <article
                key={contributor.name}
                className="flex flex-col gap-4 rounded-[1.75rem] border border-line bg-[linear-gradient(180deg,#ffffff,#f8fafc)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-sm font-semibold text-white">
                    #{contributor.rank}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-ink">{contributor.name}</h2>
                    <p className="text-sm text-slate-500">
                      Added {contributor.playerCount} player
                      {contributor.playerCount === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
                <div className="inline-flex w-fit rounded-2xl bg-accentSoft px-4 py-2 text-sm font-semibold text-accent">
                  {contributor.playerCount} profiles
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[1.75rem] border border-dashed border-line bg-field px-5 py-6">
            <h2 className="text-lg font-semibold text-ink">No contributors yet</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Add the first player profile and the contributor leaderboard will appear here.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
