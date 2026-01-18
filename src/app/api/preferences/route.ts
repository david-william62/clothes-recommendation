import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { preferenceSchema } from "@/lib/validations";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const preference = await prisma.userPreference.findUnique({
      where: { userId: session.user.id },
    });

    return NextResponse.json({ success: true, preference });
  } catch (error) {
    console.error("Get preference error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get preferences" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validated = preferenceSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.errors },
        { status: 400 }
      );
    }

    const { gender, size } = validated.data;

    const preference = await prisma.userPreference.upsert({
      where: { userId: session.user.id },
      update: { gender, size },
      create: { userId: session.user.id, gender, size },
    });

    return NextResponse.json({
      success: true,
      message: "Preferences saved successfully",
      preference,
    });
  } catch (error) {
    console.error("Save preference error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save preferences" },
      { status: 500 }
    );
  }
}
