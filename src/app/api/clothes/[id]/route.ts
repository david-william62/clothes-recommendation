import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { clothesSchema } from "@/lib/validations";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const clothes = await prisma.clothes.findUnique({
      where: { id },
      include: {
        category: true,
        sizes: true,
      },
    });

    if (!clothes) {
      return NextResponse.json(
        { success: false, error: "Clothes not found" },
        { status: 404 }
      );
    }

    // Increment view count
    await prisma.clothes.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, clothes });
  } catch (error) {
    console.error("Get clothes error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch clothes" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const validated = clothesSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.errors },
        { status: 400 }
      );
    }

    const { sizes, ...clothesData } = validated.data;

    // Delete existing sizes and recreate
    await prisma.clothesSize.deleteMany({ where: { clothesId: id } });

    const clothes = await prisma.clothes.update({
      where: { id },
      data: {
        ...clothesData,
        imageUrl: clothesData.imageUrl || null,
        description: clothesData.description || null,
        sizes: {
          create: sizes,
        },
      },
      include: {
        category: true,
        sizes: true,
      },
    });

    return NextResponse.json({ success: true, clothes });
  } catch (error) {
    console.error("Update clothes error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update clothes" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    await prisma.clothes.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: "Clothes deleted successfully",
    });
  } catch (error) {
    console.error("Delete clothes error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete clothes" },
      { status: 500 }
    );
  }
}
