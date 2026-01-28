import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // 아직 DB 연동 전 → 폴더 API 스켈레톤
  return NextResponse.json({
    success: true,
    folders: [],
    message: "Folders endpoint is ready."
  });
}
