"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface CustomPromptProps {
  prompt: string
  onPromptChange: (prompt: string) => void
}

export function CustomPrompt({ prompt, onPromptChange }: CustomPromptProps) {
  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-black">Custom Instructions</CardTitle>
        <CardDescription>Customize how you want the AI to summarize your meeting notes</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="e.g., Summarize in bullet points for executives, Highlight only action items, etc."
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          className="min-h-[100px] border border-gray-300"
        />
      </CardContent>
    </Card>
  )
}
