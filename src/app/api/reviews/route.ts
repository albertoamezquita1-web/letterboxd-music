import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const { releaseId, author, rating, body } = await request.json();

    if (!releaseId) {
      return NextResponse.json({ error: "releaseId required" }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: { 
        releaseId, 
        author: author || "Anonymous", 
        rating: rating ? Number(rating) : null, 
        body 
      },
    });

    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
