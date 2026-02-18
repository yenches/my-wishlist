import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { WishlistItem } from '@/lib/types';

export const dynamic = "force-dynamic";

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Хелпер для чтения БД
function readDB(): WishlistItem[] {
  if (!fs.existsSync(DB_PATH)) {
    // Если папки data нет, создаем её
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify([]));
    return [];
  }
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

// Хелпер для записи БД
function writeDB(data: WishlistItem[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// GET: Получить список
export async function GET() {
  const data = readDB();
  return NextResponse.json(data);
}

// POST: Добавить
export async function POST(req: Request) {
  const body = await req.json();
  const db = readDB();
  
  const newItem: WishlistItem = {
    id: Date.now(),
    ...body,
  };
  
  db.push(newItem);
  writeDB(db);
  
  return NextResponse.json(newItem);
}

// PATCH: Редактировать
export async function PATCH(req: Request) {
  const body = await req.json();
  const { id, ...updates } = body;

  if (!id) {
     return NextResponse.json({ error: 'ID required' }, { status: 400 });
  }

  let db = readDB();
  const index = db.findIndex((item) => item.id === Number(id));

  if (index === -1) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  db[index] = { ...db[index], ...updates };
  writeDB(db);

  return NextResponse.json(db[index]);
}

// DELETE: Удалить
export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  let db = readDB();
  db = db.filter((item) => item.id !== Number(id));
  writeDB(db);

  return NextResponse.json({ success: true });
}
