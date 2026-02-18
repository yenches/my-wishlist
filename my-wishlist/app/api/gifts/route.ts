// app/api/gifts/route.ts


import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = "force-dynamic";

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Хелпер для чтения БД
function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    // Если папки data нет, создаем её
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    fs.writeFileSync(DB_PATH, JSON.stringify([]));
    return [];
  }
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

// Хелпер для записи БД
function writeDB(data: any) {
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
  
  const newItem = {
    id: Date.now(),
    ...body,
  };
  
  db.push(newItem);
  writeDB(db);
  
  return NextResponse.json(newItem);
}

// DELETE: Удалить (нужно передать ID через searchParams для простоты в этом примере)
// В идеале: app/api/gifts/[id]/route.ts, но сделаем проще для старта
export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  let db = readDB();
  db = db.filter((item: any) => item.id !== Number(id));
  writeDB(db);

  return NextResponse.json({ success: true });
}