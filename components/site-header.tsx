"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const isPlayers = pathname === "/";
  const isContributors = pathname === "/contributors";
  const isAddPlayer = pathname === "/players/new";
  const activeClass = "bg-ink text-white shadow-sm";
  const inactiveClass = "border border-line bg-white/80 text-ink hover:bg-slate-50";

  return (
    <header className="relative z-20 mb-8 flex flex-col gap-4 rounded-[2rem] border border-white/70 bg-white/80 px-5 py-5 shadow-card backdrop-blur-xl md:flex-row md:items-center md:justify-between">
      <div>
        <Link href="/" className="text-xl font-semibold tracking-[-0.04em] text-ink sm:text-2xl">
          India Women Football DB
        </Link>
        <p className="mt-1 text-sm text-slate-600">
          Player profiles, simple records, and a cleaner football data workflow.
        </p>
      </div>
      <nav className="flex gap-3 text-sm font-medium">
        <Link
          href="/"
          className={`inline-flex rounded-2xl px-4 py-2 transition ${isPlayers ? activeClass : inactiveClass}`}
        >
          Players
        </Link>
        <Link
          href="/players/new"
          className={`inline-flex rounded-2xl px-4 py-2 transition ${isAddPlayer ? activeClass : inactiveClass}`}
        >
          Add player
        </Link>
        <Link
          href="/contributors"
          className={`inline-flex rounded-2xl px-4 py-2 transition ${isContributors ? activeClass : inactiveClass}`}
        >
          Top contributors
        </Link>
      </nav>
    </header>
  );
}
