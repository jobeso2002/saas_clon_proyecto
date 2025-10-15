import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Verificar o crear usuario
    let user = await db.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      user = await db.user.create({
        data: { 
          id: userId,
          email: null
        } as any,
      });
    }

    const { name, rol, level } = await req.json();

    // Crear la entrevista
    const interview = await db.interview.create({
      data: {
        userId: userId,
        name: name,
        rol: rol,
        difficulty: level,
        startedAt: new Date(),
      },
    });

    return NextResponse.json(interview, { status: 200 });
    
  } catch (error) {
    console.log("Error creating interview:", error);
    return new NextResponse("Internal error", { status: 500 });
  }
}