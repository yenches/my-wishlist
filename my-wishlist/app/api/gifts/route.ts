import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { LinkItem } from '@/lib/types';

export const dynamic = "force-dynamic";

export async function GET() {
  const gifts = await prisma.gift.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const mappedGifts = gifts.map(gift => ({
    ...gift,
    links: JSON.parse(gift.links as string) as LinkItem[]
  }));

  return NextResponse.json(mappedGifts);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { title, price, image, links, description } = body;

  const newGift = await prisma.gift.create({
    data: {
      title,
      price: Number(price),
      image,
      links: JSON.stringify(links || []),
      description: description || null,
    },
  });

  return NextResponse.json({
    ...newGift,
    links: JSON.parse(newGift.links),
  });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { id, ...updates } = body;

  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dataToUpdate: any = { ...updates };

  if (dataToUpdate.links) {
    dataToUpdate.links = JSON.stringify(dataToUpdate.links);
  }
  if (dataToUpdate.price !== undefined) {
    dataToUpdate.price = Number(dataToUpdate.price);
  }

  try {
    const updatedGift = await prisma.gift.update({
      where: { id: Number(id) },
      data: dataToUpdate,
    });
    return NextResponse.json({
        ...updatedGift,
        links: JSON.parse(updatedGift.links),
    });
  } catch (_) {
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
  } catch (_) {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
