import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const player = await prisma.player.findUnique({
    where: { id: Number(id) },
    include: {
      stats: true,
      career: {
        orderBy: { season: "desc" }
      }
    }
  });

  if (!player) {
    return NextResponse.json({ error: "Player not found." }, { status: 404 });
  }

  return NextResponse.json(player);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const body = (await request.json()) as {
    name?: string;
    age?: number;
    state?: string;
    position?: string;
    preferredLeg?: string;
    club?: string;
    league?: string;
    createdBy?: string;
    playerPhoto?: string;
    clubLogo?: string;
    bio?: string;
    instagram?: string;
    xLink?: string;
    clubProfile?: string;
    isRetired?: boolean;
  };

  const existing = await prisma.player.findUnique({
    where: { id: Number(id) }
  });

  if (!existing) {
    return NextResponse.json({ error: "Player not found." }, { status: 404 });
  }

  const player = await prisma.player.update({
    where: { id: Number(id) },
    data: {
      ...(body.name ? { name: body.name.trim() } : {}),
      ...(body.age ? { age: Number(body.age) } : {}),
      ...(typeof body.state === "string" ? { state: body.state.trim() || null } : {}),
      ...(body.position ? { position: body.position.trim() } : {}),
      ...(typeof body.preferredLeg === "string"
        ? { preferredLeg: body.preferredLeg.trim() || null }
        : {}),
      ...(body.club ? { club: body.club.trim() } : {}),
      ...(body.league ? { league: body.league.trim() } : {}),
      ...(body.createdBy ? { createdBy: body.createdBy.trim() } : {}),
      ...(typeof body.playerPhoto === "string" ? { playerPhoto: body.playerPhoto.trim() || null } : {}),
      ...(typeof body.clubLogo === "string" ? { clubLogo: body.clubLogo.trim() || null } : {}),
      ...(typeof body.bio === "string" ? { bio: body.bio.trim() || null } : {}),
      ...(typeof body.instagram === "string"
        ? { instagram: body.instagram.trim() || null }
        : {}),
      ...(typeof body.xLink === "string" ? { xLink: body.xLink.trim() || null } : {}),
      ...(typeof body.clubProfile === "string"
        ? { clubProfile: body.clubProfile.trim() || null }
        : {}),
      ...(typeof body.isRetired === "boolean" ? { isRetired: body.isRetired } : {})
    },
    include: {
      stats: true,
      career: true
    }
  });

  return NextResponse.json(player);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;

  const existing = await prisma.player.findUnique({
    where: { id: Number(id) }
  });

  if (!existing) {
    return NextResponse.json({ error: "Player not found." }, { status: 404 });
  }

  await prisma.player.delete({
    where: { id: Number(id) }
  });

  return NextResponse.json({ success: true });
}
