import { NextResponse } from "next/server";
import { getContent, saveContent, SiteContent } from "@/app/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getContent());
}

export async function PUT(request: Request) {
  const content = (await request.json()) as SiteContent;
  await saveContent(content);
  return NextResponse.json({ ok: true, content });
}
