import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface AnalyzeRequest {
  machineId: string;
  machineType: string;
  machineAge: string;
  operatingHours: string;
  productionLoad: string;
  temperature: string;
  vibration: string;
  pressure: string;
  lastMaintenance: string;
  notes: string;
}

interface Diagnosis {
  machineId: string;
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  likelyCause: string;
  recommendedAction: string;
  urgencyWindow: string;
  confidence: "Low" | "Medium" | "High";
}

async function callGroq(body: AnalyzeRequest): Promise<Diagnosis> {
  const groqApiKey = process.env.GROQ_API_KEY;

  if (!groqApiKey) {
    throw new Error("GROQ_API_KEY not configured");
  }

  const prompt = `Analyze this machine's condition:
Machine ID: ${body.machineId}
Type: ${body.machineType}
Age: ${body.machineAge} months
Operating Hours: ${body.operatingHours}
Production Load: ${body.productionLoad}%
Temperature: ${body.temperature}°C
Vibration: ${body.vibration} mm/s
${body.pressure ? `Pressure: ${body.pressure} bar` : "Pressure: N/A"}
${body.lastMaintenance ? `Last Maintenance: ${body.lastMaintenance}` : "Last Maintenance: N/A"}
${body.notes ? `Operator Notes: ${body.notes}` : "Operator Notes: none"}
Return a JSON diagnosis.`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${groqApiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are a certified industrial maintenance expert. Return ONLY valid JSON with these exact fields:
{
  "machineId": "string",
  "riskLevel": "Low | Medium | High | Critical",
  "likelyCause": "string",
  "recommendedAction": "string",
  "urgencyWindow": "string",
  "confidence": "Low | Medium | High"
}
Cross-reference parameters against safe ranges. Never fabricate certainty.`,
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Groq error:", response.status, text);
    throw new Error("AI analysis failed");
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty AI response");

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Invalid AI response format");

  return JSON.parse(jsonMatch[0]);
}

export async function POST(req: NextRequest) {
  try {
    const body: AnalyzeRequest = await req.json();

    const required = ["machineId", "machineType", "machineAge", "operatingHours", "productionLoad", "temperature", "vibration"];
    for (const field of required) {
      if (!body[field as keyof AnalyzeRequest]) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 });
      }
    }

    const diagnosis = await callGroq(body);

    // Upsert machine via Prisma
    await prisma.machine.upsert({
      where: { id: body.machineId },
      update: {
        type: body.machineType,
        ageMonths: parseInt(body.machineAge),
      },
      create: {
        id: body.machineId,
        type: body.machineType,
        ageMonths: parseInt(body.machineAge),
      },
    });

    // Insert analysis via Prisma
    const analysis = await prisma.analysis.create({
      data: {
        machineId: body.machineId,
        machineType: body.machineType,
        riskLevel: diagnosis.riskLevel,
        likelyCause: diagnosis.likelyCause,
        recommendedAction: diagnosis.recommendedAction,
        urgencyWindow: diagnosis.urgencyWindow,
        confidence: diagnosis.confidence,
        temperature: parseFloat(body.temperature),
        vibration: parseFloat(body.vibration),
        pressure: body.pressure ? parseFloat(body.pressure) : null,
        operatingHours: parseInt(body.operatingHours),
        productionLoad: parseInt(body.productionLoad),
        machineAge: parseInt(body.machineAge),
        operatorNotes: body.notes || null,
      },
    });

    // Alert for High / Critical
    if (diagnosis.riskLevel === "High" || diagnosis.riskLevel === "Critical") {
      await prisma.alert.create({
        data: { analysisId: analysis.id },
      });
    }

    return NextResponse.json({ ...diagnosis, id: analysis.id });
  } catch (err) {
    console.error("Analyze error:", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
