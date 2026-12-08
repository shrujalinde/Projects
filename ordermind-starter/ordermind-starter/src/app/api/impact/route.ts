import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { calculateOrderImpacts } from "@/features/impact/impact-engine";
import { impactRequestSchema } from "@/features/impact/impact-schemas";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const input = impactRequestSchema.parse(body);
    const result = calculateOrderImpacts(input.orders, input.disruption);
    return NextResponse.json({ data: result });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Invalid request", details: error.issues }, { status: 400 });
    }
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
    }
    return NextResponse.json({ error: "Unable to calculate impact" }, { status: 500 });
  }
}
