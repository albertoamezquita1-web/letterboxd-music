import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET() {
  try {
    const releases = await prisma.release.findMany({
      orderBy: { createdAt: 'desc' },
      include: { reviews: true },
    });
    return NextResponse.json(releases);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
