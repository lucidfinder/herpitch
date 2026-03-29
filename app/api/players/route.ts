import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const club = searchParams.get("club");

  const players = await prisma.player.findMany({
    where: {
      ...(search
        ? {
            name: {
              contains: search,
              mode: "insensitive"
            }
          }
        : {}),
      ...(club ? { club } : {})
    },
    include: {
      stats: true
    },
    orderBy: {
      name: "asc"
    }
  });

  return NextResponse.json(players);
}

export async function POST(request: NextRequest) {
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

  if (!body.name || !body.position || !body.club || !body.league || !body.age || !body.createdBy) {
    return NextResponse.json(
      { error: "Name, age, position, current club, league, and username are required." },
      { status: 400 }
    );
  }

  if (Number(body.age) < 14) {
    return NextResponse.json({ error: "Age must be 14 or above." }, { status: 400 });
  }

  const player = await prisma.player.create({
    data: {
      name: body.name.trim(),
      age: Number(body.age),
      state: body.state?.trim() || null,
      position: body.position.trim(),
      preferredLeg: body.preferredLeg?.trim() || null,
      club: body.club.trim(),
      league: body.league.trim(),
      playerPhoto: body.playerPhoto?.trim() || null,
      clubLogo: body.clubLogo?.trim() || null,
      bio: body.bio?.trim() || null,
      instagram: body.instagram?.trim() || null,
      xLink: body.xLink?.trim() || null,
      clubProfile: body.clubProfile?.trim() || null,
      isRetired: Boolean(body.isRetired),
      createdBy: body.createdBy.trim(),
      stats: {
        create: {
          matches: 0,
          goals: 0,
          assists: 0
        }
      }
    }
  });

  return NextResponse.json(player, { status: 201 });
}
