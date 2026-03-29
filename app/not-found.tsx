import Link from "next/link";

export default function NotFound() {
  return (
    <main className="rounded-[2rem] border border-line bg-white p-8 shadow-card">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Not found</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
        That player record could not be found.
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
        The profile may have been removed or the URL is incorrect. You can return to the player list and continue browsing from there.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-2xl bg-ink px-4 py-2 text-sm font-medium text-white"
      >
        Back to players
      </Link>
    </main>
  );
}
