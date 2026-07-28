import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const machines = await prisma.machine.findMany({
      orderBy: { id: "asc" },
      include: {
        analyses: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { riskLevel: true },
        },
      },
    });

    const rows = machines.map((m) => ({
      id: m.id,
      type: m.type,
      age_months: m.ageMonths,
      latest_risk: m.analyses[0]?.riskLevel ?? null,
      created_at: m.createdAt,
    }));

    return NextResponse.json(rows);
  } catch (err) {
    console.error("Machines error:", err);
    return NextResponse.json({ error: "Failed to fetch machines" }, { status: 500 });
  }
}
