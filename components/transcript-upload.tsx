"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface TranscriptUploadProps {
  transcript: string
  onTranscriptChange: (transcript: string) => void
}

export function TranscriptUpload({ transcript, onTranscriptChange }: TranscriptUploadProps) {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === "text/plain") {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        onTranscriptChange(content)
      }
      reader.readAsText(file)
    }
  }

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-black">Upload Transcript</CardTitle>
        <CardDescription>
          Upload a text file containing your meeting transcript or paste the content directly
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="file-upload">Upload Text File</Label>
          <Input
            id="file-upload"
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            className="border border-gray-300"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="transcript">Or Paste Transcript Here</Label>
          <Textarea
            id="transcript"
            placeholder="Paste your meeting transcript here..."
            value={transcript}
            onChange={(e) => onTranscriptChange(e.target.value)}
            className="min-h-[200px] border border-gray-300"
          />
        </div>
      </CardContent>
    </Card>
  )
}
