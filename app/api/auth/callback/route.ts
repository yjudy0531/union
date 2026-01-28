import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // 아직 Auth 연동 전 → 콜백 스켈레톤
  return NextResponse.json({
    success: true,
    message: "Auth callback endpoint is ready."
  });
}
