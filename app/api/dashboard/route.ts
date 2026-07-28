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
          select: {
            riskLevel: true,
            temperature: true,
            vibration: true,
          },
        },
      },
    });

    const allMachines = machines.map((m) => ({
      id: m.id,
      type: m.type,
      age_months: m.ageMonths,
      latest_risk: m.analyses[0]?.riskLevel ?? null,
      latest_temp: m.analyses[0]?.temperature ?? null,
      latest_vibration: m.analyses[0]?.vibration ?? null,
      created_at: m.createdAt,
    }));

    const latestRisks = allMachines
      .map((m) => m.latest_risk)
      .filter(Boolean) as string[];

    const total = allMachines.length;
    const atRisk = latestRisks.filter((r) => r === "High" || r === "Critical").length;
    const critical = latestRisks.filter((r) => r === "Critical").length;
    const healthy = latestRisks.filter((r) => r === "Low").length;

    const unacknowledgedAlerts = await prisma.alert.count({
      where: { acknowledged: false },
    });

    return NextResponse.json({
      machines: allMachines,
      counts: { total, at_risk: atRisk, critical, healthy },
      unacknowledgedAlerts,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    return NextResponse.json({ error: "Failed to fetch dashboard" }, { status: 500 });
  }
}
