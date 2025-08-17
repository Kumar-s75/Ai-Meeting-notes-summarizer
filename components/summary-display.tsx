"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface SummaryDisplayProps {
  summary: string
  onSummaryChange: (summary: string) => void
}

export function SummaryDisplay({ summary, onSummaryChange }: SummaryDisplayProps) {
  const [isEditing, setIsEditing] = useState(false)

  const handleToggleEdit = () => {
    setIsEditing(!isEditing)
  }

  if (!summary) return null

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-black">
          <span>Generated Summary</span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleToggleEdit}
            className="border border-gray-300 bg-transparent"
          >
            {isEditing ? "Save" : "Edit"}
          </Button>
        </CardTitle>
        <CardDescription>Review and edit the AI-generated summary before sharing</CardDescription>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <Textarea
            value={summary}
            onChange={(e) => onSummaryChange(e.target.value)}
            className="min-h-[300px] border border-gray-300"
          />
        ) : (
          <div className="whitespace-pre-wrap bg-gray-50 p-4 rounded border border-gray-200">{summary}</div>
        )}
      </CardContent>
    </Card>
  )
}
