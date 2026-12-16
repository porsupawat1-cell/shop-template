import { NextResponse } from "next/server";
import { templates } from "@/data/templates";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: Context
) {
  const { id } = await params;

  const template = templates.find(
    (item) => item.id === Number(id)
  );

  if (!template) {
    return NextResponse.json(
      { message: "Template not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(template);
}