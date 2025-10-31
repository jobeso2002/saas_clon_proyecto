import { db } from "@/lib/db";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const user = await currentUser()

  try {
    

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Verificar o crear usuario
    let userTmp = await db.user.findUnique({
      where: { userId: user.id },
    });

    if (!userTmp) {
      userTmp = await db.user.create({
        data: { 
          userId: user.id,
          email: user?.emailAddresses[0].emailAddress,
          name: user.firstName,
        },
      });
    }

    const { name, rol, level } = await req.json();

    // Crear la entrevista
    const interview = await db.interview.create({
      data: {
        userId: userTmp.id,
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