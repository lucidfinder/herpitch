import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const playerId = Number(id);
  const body = (await request.json()) as {
    matches?: number;
    goals?: number;
    assists?: number;
  };

  const player = await prisma.player.findUnique({
    where: { id: playerId },
    include: { stats: true }
  });

  if (!player) {
    return NextResponse.json({ error: "Player not found." }, { status: 404 });
  }

  const stats = await prisma.stats.upsert({
    where: { playerId },
    create: {
      playerId,
      matches: Math.max(0, Number(body.matches ?? 0)),
      goals: Math.max(0, Number(body.goals ?? 0)),
      assists: Math.max(0, Number(body.assists ?? 0))
    },
    update: {
      matches: Math.max(0, Number(body.matches ?? player.stats?.matches ?? 0)),
      goals: Math.max(0, Number(body.goals ?? player.stats?.goals ?? 0)),
      assists: Math.max(0, Number(body.assists ?? player.stats?.assists ?? 0))
    }
  });

  return NextResponse.json(stats);
}
