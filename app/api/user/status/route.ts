import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
    const { userId } = await auth();
    if (!userId) {
        return new NextResponse("Unauthorized" , { status: 401 });
    }

    const user = await db.user.findUnique({
        where: {
            userId: userId,
        },
        select: {
            hasPaid: true,
            hasUsedFreeTrial: true,
        },
    });

    if(!user){
        return NextResponse.json({
            hasPaid: false,
            hasUsedFreeTrial: false,
        });
    }

    return NextResponse.json(user);
}