import { type NextRequest, NextResponse } from "next/server"
import { createGroq } from "@ai-sdk/groq"
import { generateText } from "ai"

if (!process.env.GROQ_API_KEY) {
  console.error("GROQ_API_KEY environment variable is not set")
}

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "Groq API key is not configured. Please add GROQ_API_KEY to your environment variables." },
        { status: 500 },
      )
    }

    const { transcript, prompt } = await request.json()

    if (!transcript || !prompt) {
      return NextResponse.json({ error: "Transcript and prompt are required" }, { status: 400 })
    }

    const { text } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      system:
        "You are an expert meeting summarizer. Follow the user's instructions precisely to create clear, actionable summaries.",
      prompt: `${prompt}\n\nMeeting Transcript:\n${transcript}`,
    })

    return NextResponse.json({ summary: text })
  } catch (error) {
    console.error("Error generating summary:", error)
    if (error instanceof Error && error.message.includes("API key")) {
      return NextResponse.json(
        { error: "Groq API key is missing or invalid. Please check your GROQ_API_KEY environment variable." },
        { status: 500 },
      )
    }
    return NextResponse.json({ error: "Failed to generate summary" }, { status: 500 })
  }
}
