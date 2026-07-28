import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";

function getConnectionString(): string {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }
  const host = process.env.MYSQL_HOST ;
  const port = process.env.MYSQL_PORT ;
  const user = process.env.MYSQL_USER ;
  const password = process.env.MYSQL_PASSWORD ;
  const database = process.env.MYSQL_DATABASE ;
  return `mysql://${user}:${password}@${host}:${port}/${database}`;
}

const adapter = new PrismaMariaDb(getConnectionString());
const prisma = new PrismaClient({ adapter });

const machines = [
  { id: "CNC-01", type: "CNC", ageMonths: 36 },
  { id: "CNC-04", type: "CNC", ageMonths: 48 },
  { id: "IM-02", type: "Injection Molding", ageMonths: 24 },
  { id: "CV-01", type: "Conveyor", ageMonths: 72 },
  { id: "PR-03", type: "Press", ageMonths: 96 },
  { id: "RB-01", type: "Robot", ageMonths: 18 },
];

const analyses = [
  {
    machineId: "CNC-01", machineType: "CNC", riskLevel: "Low",
    likelyCause: "All parameters within normal operating range",
    recommendedAction: "Continue routine monitoring. Next scheduled maintenance in 120 operating hours.",
    urgencyWindow: "Not urgent", confidence: "High",
    temperature: 52.1, vibration: 1.2, operatingHours: 8420, productionLoad: 72, machineAge: 36,
  },
  {
    machineId: "CNC-04", machineType: "CNC", riskLevel: "High",
    likelyCause: "Spindle bearing degradation — vibration signature matches early-stage raceway spalling",
    recommendedAction: "Inspect and replace spindle bearing within 72 operating hours. Reduce feed rate by 20% until maintenance window.",
    urgencyWindow: "72 operating hours", confidence: "High",
    temperature: 68.5, vibration: 4.2, operatingHours: 12500, productionLoad: 85, machineAge: 48,
  },
  {
    machineId: "IM-02", machineType: "Injection Molding", riskLevel: "Medium",
    likelyCause: "Injection screw wear — inconsistent melt temperature suggests gradual degradation",
    recommendedAction: "Schedule screw inspection within 2 weeks. Monitor barrel temperature trends daily.",
    urgencyWindow: "14 days", confidence: "Medium",
    temperature: 185, vibration: 2.8, operatingHours: 6300, productionLoad: 90, machineAge: 24,
  },
  {
    machineId: "CV-01", machineType: "Conveyor", riskLevel: "Low",
    likelyCause: "Belt tension within tolerance — minor tracking deviation noted",
    recommendedAction: "Adjust tracking during next scheduled maintenance. No immediate action required.",
    urgencyWindow: "30 days", confidence: "High",
    temperature: 38, vibration: 0.9, operatingHours: 15000, productionLoad: 65, machineAge: 72,
  },
  {
    machineId: "PR-03", machineType: "Press", riskLevel: "Critical",
    likelyCause: "Hydraulic pump cavitation — pressure drop exceeds safe threshold. Particulate contamination likely.",
    recommendedAction: "Immediate shutdown. Inspect hydraulic pump and replace hydraulic fluid. Check suction strainer for blockage.",
    urgencyWindow: "Immediate", confidence: "High",
    temperature: 78.2, vibration: 6.1, operatingHours: 22000, productionLoad: 95, machineAge: 96,
  },
  {
    machineId: "RB-01", machineType: "Robot", riskLevel: "Low",
    likelyCause: "Joint temperature and vibration within normal parameters",
    recommendedAction: "Continue routine monitoring. Recalibrate end-effector at next scheduled maintenance.",
    urgencyWindow: "Not urgent", confidence: "High",
    temperature: 44, vibration: 1.5, operatingHours: 4800, productionLoad: 60, machineAge: 18,
  },
  {
    machineId: "PR-03", machineType: "Press", riskLevel: "Medium",
    likelyCause: "Pressure fluctuation detected — intermittent valve response suggests solenoid wear",
    recommendedAction: "Inspect hydraulic solenoid valves. Replace any with delayed response. Schedule within 7 days.",
    urgencyWindow: "7 days", confidence: "Medium",
    temperature: 72, vibration: 3.4, operatingHours: 21000, productionLoad: 88, machineAge: 96,
  },
];

async function main() {
  console.log("Seeding database...");

  for (const m of machines) {
    await prisma.machine.upsert({
      where: { id: m.id },
      update: { type: m.type, ageMonths: m.ageMonths },
      create: m,
    });
    console.log(`  Machine: ${m.id}`);
  }

  for (const a of analyses) {
    const analysis = await prisma.analysis.create({ data: a });
    if (a.riskLevel === "High" || a.riskLevel === "Critical") {
      await prisma.alert.create({
        data: { analysisId: analysis.id },
      });
    }
    console.log(`  Analysis: ${a.machineId} — ${a.riskLevel}`);
  }

  console.log("Seed complete.");
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error("Seed failed:", e);
  prisma.$disconnect();
  process.exit(1);
});
