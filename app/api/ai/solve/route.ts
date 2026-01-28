import { NextResponse } from "next/server";

export async function POST(request: Request) {
  return NextResponse.json({
    success: true,
    solution: "AI solve endpoint is ready.",
    explanation: "This is a placeholder response before AI integration."
  });
}
