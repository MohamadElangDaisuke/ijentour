import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { defaultStories } from "@/app/lib/stories";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function GET(request: Request) {
  const adminRequest = new URL(request.url).searchParams.get("admin") === "true";

  try {
    if (adminRequest && !(await requireAdmin(request))) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Please login as an administrator." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const where: any = {};
    if (category && category !== "all") {
      where.category = category;
    }

    let items = await prisma.galleryItem.findMany({
      where,
      orderBy: { sortOrder: "asc" },
    });

    if (adminRequest && (await prisma.galleryItem.count()) === 0) {
      await prisma.galleryItem.createMany({
        data: defaultStories.map((story, index) => ({
          id: story.id,
          title: story.title,
          image: story.image,
          caption: story.title,
          category: "crater",
          isFeatured: true,
          sortOrder: index,
        })),
        skipDuplicates: true,
      });
      items = await prisma.galleryItem.findMany({
        where,
        orderBy: { sortOrder: "asc" },
      });
    }

    if (items.length === 0 && !adminRequest) {
      return NextResponse.json({ success: true, items: defaultStories, gallery: defaultStories });
    }

    return NextResponse.json({ success: true, items, gallery: items });
  } catch (error: any) {
    if (adminRequest) {
      console.error("GET /api/gallery admin bootstrap failed:", error);
      return NextResponse.json(
        { success: false, error: "Failed to load gallery." },
        { status: 500 }
      );
    }
    console.warn("GET /api/gallery fallback used:", error?.message || error);
    return NextResponse.json({ success: true, items: defaultStories, gallery: defaultStories });
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireAdmin(request);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized. Please login as an administrator." }, { status: 401 });
    }

    const { title, image, caption, category = "crater", isFeatured = true } = await request.json();

    if (!title || !image) {
      return NextResponse.json({ error: "Title and image link are required." }, { status: 400 });
    }

    const item = await prisma.galleryItem.create({
      data: {
        title,
        image,
        caption: caption || title,
        category,
        isFeatured: Boolean(isFeatured),
      },
    });

    try {
      revalidatePath("/");
      revalidatePath("/gallery");
    } catch {}

    return NextResponse.json({ success: true, item });
  } catch (error: any) {
    console.error("POST /api/gallery error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to add gallery photo." },
      { status: 500 }
    );
  }
}
