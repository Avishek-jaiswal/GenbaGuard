import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const machineId = searchParams.get("machineId");
    const riskLevel = searchParams.get("riskLevel");
    const dateFrom = searchParams.get("dateFrom");

    const where: Record<string, unknown> = {};

    if (machineId) {
      where.machineId = { contains: machineId };
    }
    if (riskLevel) {
      where.riskLevel = riskLevel;
    }
    if (dateFrom) {
      where.createdAt = { gte: new Date(dateFrom) };
    }

    const analyses = await prisma.analysis.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        alerts: { select: { id: true } },
      },
    });

    const rows = analyses.map((a) => ({
      id: a.id,
      machine_id: a.machineId,
      machine_type: a.machineType,
      risk_level: a.riskLevel,
      likely_cause: a.likelyCause,
      recommended_action: a.recommendedAction,
      urgency_window: a.urgencyWindow,
      confidence: a.confidence,
      temperature: a.temperature,
      vibration: a.vibration,
      created_at: a.createdAt,
      has_alert: a.alerts.length > 0,
    }));

    return NextResponse.json(rows);
  } catch (err) {
    console.error("History error:", err);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}
