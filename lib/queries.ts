import { prisma } from "@/lib/prisma";

export async function getClubs() {
  const clubs = await prisma.player.findMany({
    distinct: ["club"],
    select: { club: true },
    orderBy: { club: "asc" }
  });

  return clubs.map((item) => item.club);
}

export async function getPositions() {
  const positions = await prisma.player.findMany({
    distinct: ["position"],
    select: { position: true },
    orderBy: { position: "asc" }
  });

  return positions.map((item) => item.position);
}

export async function getTopContributors(limit = 5) {
  const contributors = await prisma.player.groupBy({
    by: ["createdBy"],
    _count: {
      _all: true
    },
    orderBy: [
      {
        _count: {
          createdBy: "desc"
        }
      },
      {
        createdBy: "asc"
      }
    ],
    take: limit
  });

  return contributors.map((contributor, index) => ({
    rank: index + 1,
    name: contributor.createdBy,
    playerCount: contributor._count._all
  }));
}

export async function getPlayers(
  search?: string,
  club?: string,
  position?: string,
  status?: string
) {
  return prisma.player.findMany({
    where: {
      ...(search
        ? {
            name: {
              contains: search,
              mode: "insensitive"
            }
          }
        : {}),
      ...(club ? { club } : {}),
      ...(position ? { position } : {}),
      ...(status === "active" ? { isRetired: false } : {}),
      ...(status === "retired" ? { isRetired: true } : {})
    },
    include: {
      stats: true
    },
    orderBy: { name: "asc" }
  });
}

export async function getPlayer(id: number) {
  return prisma.player.findUnique({
    where: { id },
    include: {
      stats: true,
      career: {
        orderBy: { season: "desc" }
      }
    }
  });
}
