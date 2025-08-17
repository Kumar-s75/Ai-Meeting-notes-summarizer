"use client"

import { useState } from "react"

export function useAISummarizer() {
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSummary = async (transcript: string, prompt: string): Promise<string> => {
    if (!transcript.trim()) {
      throw new Error("Please upload a transcript or enter text first.")
    }

    setIsGenerating(true)
    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transcript,
          prompt,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate summary")
      }

      const data = await response.json()
      return data.summary
    } finally {
      setIsGenerating(false)
    }
  }

  return {
    generateSummary,
    isGenerating,
  }
}
