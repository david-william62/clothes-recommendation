import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { clothesSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gender = searchParams.get("gender");
    const size = searchParams.get("size");
    const categoryId = searchParams.get("categoryId");
    const featured = searchParams.get("featured");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");

    const where: Record<string, unknown> = {};

    if (gender && gender !== "all") {
      where.OR = [{ gender }, { gender: "unisex" }];
    }

    if (size) {
      where.sizes = { some: { size, stock: { gt: 0 } } };
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    const [clothes, total] = await Promise.all([
      prisma.clothes.findMany({
        where,
        include: {
          category: { select: { id: true, name: true } },
          sizes: true,
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.clothes.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      clothes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get clothes error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch clothes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validated = clothesSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.errors },
        { status: 400 }
      );
    }

    const { sizes, ...clothesData } = validated.data;

    const clothes = await prisma.clothes.create({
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

    return NextResponse.json(
      { success: true, clothes },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create clothes error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create clothes" },
      { status: 500 }
    );
  }
}
