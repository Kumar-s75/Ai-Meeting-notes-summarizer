"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"

interface EmailSharingProps {
  summary: string
}

export function EmailSharing({ summary }: EmailSharingProps) {
  const [emailAddresses, setEmailAddresses] = useState("")
  const [isSending, setIsSending] = useState(false)

  const sendEmail = async () => {
    if (!summary.trim() || !emailAddresses.trim()) {
      alert("Please ensure you have a summary and email addresses.")
      return
    }

    setIsSending(true)
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summary,
          emailAddresses: emailAddresses.split(",").map((email) => email.trim()),
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send email")
      }

      alert("Summary sent successfully!")
      setEmailAddresses("")
    } catch (error) {
      console.error("Error sending email:", error)
      alert("Failed to send email. Please try again.")
    } finally {
      setIsSending(false)
    }
  }

  if (!summary) return null

  return (
    <Card className="border border-gray-200">
      <CardHeader>
        <CardTitle className="text-black">Share via Email</CardTitle>
        <CardDescription>Enter email addresses (comma-separated) to share the summary</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email-addresses">Email Addresses</Label>
          <Input
            id="email-addresses"
            placeholder="email1@example.com, email2@example.com"
            value={emailAddresses}
            onChange={(e) => setEmailAddresses(e.target.value)}
            className="border border-gray-300"
          />
        </div>
        <Button
          onClick={sendEmail}
          disabled={isSending || !emailAddresses.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isSending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Send Summary"
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
