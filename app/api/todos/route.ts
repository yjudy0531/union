import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  return NextResponse.json({
    items: [],
    message: "Todos list placeholder",
  });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({
    message: "Create todo placeholder",
  });
}

export async function PUT(request: NextRequest) {
  return NextResponse.json({
    message: "Update todo placeholder",
  });
}

export async function DELETE(request: NextRequest) {
  return NextResponse.json({
    message: "Delete todo placeholder",
  });
}
