import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const playerId = Number(id);
  const body = (await request.json()) as {
    club?: string;
    season?: string;
    goals?: number;
    assists?: number;
  };

  if (!body.club || !body.season) {
    return NextResponse.json(
      { error: "Club and season are required." },
      { status: 400 }
    );
  }

  const player = await prisma.player.findUnique({
    where: { id: playerId }
  });

  if (!player) {
    return NextResponse.json({ error: "Player not found." }, { status: 404 });
  }

  const entry = await prisma.careerEntry.create({
    data: {
      playerId,
      club: body.club.trim(),
      season: body.season.trim(),
      goals: Math.max(0, Number(body.goals ?? 0)),
      assists: Math.max(0, Number(body.assists ?? 0))
    }
  });

  return NextResponse.json(entry, { status: 201 });
}
