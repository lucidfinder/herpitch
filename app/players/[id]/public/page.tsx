import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayerPublicProfile } from "@/components/player-public-profile";
import { getPlayer } from "@/lib/queries";

type PlayerPublicPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PlayerPublicPage({ params }: PlayerPublicPageProps) {
  const resolved = await params;
  const player = await getPlayer(Number(resolved.id));

  if (!player) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Link
          href={`/players/${player.id}/edit`}
          className="rounded-2xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-slate-50"
        >
          Open editable profile
        </Link>
      </div>
      <PlayerPublicProfile player={player} />
    </div>
  );
}
