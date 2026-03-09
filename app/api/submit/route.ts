import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import { analyzeRequest } from "@/lib/ai"
import { LeadSchema } from "@/lib/validate"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Validate input
    const validated = LeadSchema.parse(body)

    // AI call with 4s timeout fallback
    const ai = await Promise.race([
      analyzeRequest(validated.request),
      new Promise(resolve =>
        setTimeout(() =>
          resolve({
            summary: validated.request.slice(0, 120),
            category: "Other"
          }),
          4000
        )
      )
    ]) as { summary: string; category: string }

    console.log("AI RESULT:", ai)

    // Insert into Supabase
    const { error } = await supabase
      .from("leads")
      .insert({
        ...validated,
        ai_summary: ai.summary,
        ai_category: ai.category
      })

    if (error) throw error

    return NextResponse.json({ success: true })

  } catch (err) {
    console.error("API ERROR:", err)

    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 400 }
    )
  }
}