import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { WishlistItem, LinkItem } from '@/lib/types';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export const dynamic = "force-dynamic";

async function saveFile(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = `${crypto.randomUUID()}${path.extname(file.name)}`;

  // Ensure the upload directory exists
  const uploadDir = path.join(process.cwd(), 'public/uploads');
  await mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, filename);
  await writeFile(filePath, buffer);

  return `/uploads/${filename}`;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const owner = searchParams.get('owner');

  const gifts = await prisma.gift.findMany({
    where: owner ? { owner } : undefined,
    orderBy: { createdAt: 'desc' }
  });

  const mappedGifts = gifts.map(gift => ({
    ...gift,
    links: JSON.parse(gift.links as string) as LinkItem[]
  }));

  return NextResponse.json(mappedGifts);
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const title = formData.get('title') as string;
    const price = Number(formData.get('price'));
    const description = formData.get('description') as string | null;
    const owner = (formData.get('owner') as string) || "vadim";
    const linksJson = (formData.get('links') as string) || "[]";

    // Parse links to ensure validity, then stringify for storage
    let links: LinkItem[] = [];
    try {
      links = JSON.parse(linksJson);
    } catch (e) {
      console.error("Error parsing links JSON:", e);
      links = [];
    }

    let imageUrl = "";
    const file = formData.get('file') as File | null;
    const imageString = formData.get('image') as string | null;

    if (file && file.size > 0) {
      imageUrl = await saveFile(file);
    } else if (imageString) {
      imageUrl = imageString;
    }

    const newGift = await prisma.gift.create({
      data: {
        title,
        price,
        image: imageUrl,
        links: JSON.stringify(links),
        description: description || null,
        owner,
      },
    });

    return NextResponse.json({
      ...newGift,
      links: JSON.parse(newGift.links),
    });
  } catch (error) {
    console.error("Error in POST /api/gifts:", error);
    return NextResponse.json({ error: 'Failed to create gift' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const formData = await req.formData();
    const id = formData.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const updates: any = {};

    if (formData.has('title')) updates.title = formData.get('title') as string;
    if (formData.has('price')) updates.price = Number(formData.get('price'));
    if (formData.has('description')) updates.description = formData.get('description') as string | null;
    if (formData.has('owner')) updates.owner = formData.get('owner') as string;

    if (formData.has('links')) {
      try {
        const links = JSON.parse(formData.get('links') as string);
        updates.links = JSON.stringify(links);
      } catch (e) {
        console.error("Error parsing links JSON in PATCH:", e);
      }
    }

    const file = formData.get('file') as File | null;
    const imageString = formData.get('image') as string | null;

    if (file && file.size > 0) {
      updates.image = await saveFile(file);
    } else if (imageString !== null) {
       // Only update image string if it's explicitly provided (allow clearing? maybe empty string)
       // If imageString is provided (even empty), we update. If not in formData, we ignore.
       updates.image = imageString;
    }

    const updatedGift = await prisma.gift.update({
      where: { id: Number(id) },
      data: updates,
    });

    return NextResponse.json({
        ...updatedGift,
        links: JSON.parse(updatedGift.links),
    });
  } catch (error) {
    console.error("Error in PATCH /api/gifts:", error);
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  try {
    await prisma.gift.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
