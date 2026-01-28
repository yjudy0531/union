import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // 아직 AI 요약 연동 전 → 더미 응답
  return NextResponse.json({
    success: true,
    summary: "AI summarize endpoint is ready.",
    note: "This is a placeholder response before AI integration."
  });
}
