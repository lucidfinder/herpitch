import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
    careerId: string;
  }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id, careerId } = await context.params;
  const body = (await request.json()) as {
    club?: string;
    season?: string;
    goals?: number;
    assists?: number;
  };

  const entry = await prisma.careerEntry.findFirst({
    where: {
      id: Number(careerId),
      playerId: Number(id)
    }
  });

  if (!entry) {
    return NextResponse.json({ error: "Career entry not found." }, { status: 404 });
  }

  if (!body.club || !body.season) {
    return NextResponse.json(
      { error: "Club and season are required." },
      { status: 400 }
    );
  }

  const updated = await prisma.careerEntry.update({
    where: { id: entry.id },
    data: {
      club: body.club.trim(),
      season: body.season.trim(),
      goals: Math.max(0, Number(body.goals ?? 0)),
      assists: Math.max(0, Number(body.assists ?? 0))
    }
  });

  return NextResponse.json(updated);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id, careerId } = await context.params;

  const entry = await prisma.careerEntry.findFirst({
    where: {
      id: Number(careerId),
      playerId: Number(id)
    }
  });

  if (!entry) {
    return NextResponse.json({ error: "Career entry not found." }, { status: 404 });
  }

  await prisma.careerEntry.delete({
    where: { id: entry.id }
  });

  return NextResponse.json({ success: true });
}
