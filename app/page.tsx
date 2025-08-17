"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { TranscriptUpload } from "@/components/transcript-upload"
import { CustomPrompt } from "@/components/custom-prompt"
import { SummaryDisplay } from "@/components/summary-display"
import { EmailSharing } from "@/components/email-sharing"
import { useAISummarizer } from "@/hooks/use-ai-summarizer"

export default function MeetingNotesSummarizer() {
  const [transcript, setTranscript] = useState("")
  const [customPrompt, setCustomPrompt] = useState(
    "Summarize the key points and action items from this meeting in bullet points.",
  )
  const [summary, setSummary] = useState("")

  const { generateSummary, isGenerating } = useAISummarizer()

  const handleGenerateSummary = async () => {
    try {
      const generatedSummary = await generateSummary(transcript, customPrompt)
      setSummary(generatedSummary)
    } catch (error) {
      console.error("Error generating summary:", error)
      alert(error instanceof Error ? error.message : "Failed to generate summary. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2 py-6">
          <h1 className="text-3xl font-bold text-black">AI Meeting Notes Summarizer</h1>
          <p className="text-gray-600">Upload transcripts, customize prompts, and share AI-generated summaries</p>
        </div>

        <TranscriptUpload transcript={transcript} onTranscriptChange={setTranscript} />

        <CustomPrompt prompt={customPrompt} onPromptChange={setCustomPrompt} />

        <div className="flex justify-center">
          <Button
            onClick={handleGenerateSummary}
            disabled={isGenerating || !transcript.trim()}
            className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Summary...
              </>
            ) : (
              "Generate Summary"
            )}
          </Button>
        </div>

        <SummaryDisplay summary={summary} onSummaryChange={setSummary} />

        <EmailSharing summary={summary} />
      </div>
    </div>
  )
}
