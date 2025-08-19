"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { testTelegramConnection } from "@/lib/test-telegram"

export default function TestTelegramPage() {
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleTest = async () => {
    setIsLoading(true)
    try {
      const testResult = await testTelegramConnection()
      setResult(testResult)
    } catch (error) {
      setResult({
        success: false,
        message: `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Test Telegram Integration</CardTitle>
          <CardDescription>
            Use this page to test if your Telegram bot configuration is working correctly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleTest} disabled={isLoading} className="w-full">
            {isLoading ? "Testing..." : "Test Telegram Connection"}
          </Button>

          {result && (
            <div
              className={`p-4 rounded-md ${
                result.success
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              <h3 className="font-semibold mb-2">{result.success ? "Success!" : "Error"}</h3>
              <p className="text-sm">{result.message}</p>
            </div>
          )}

          <div className="mt-6 p-4 bg-gray-50 rounded-md">
            <h3 className="font-semibold mb-2">Setup Instructions:</h3>
            <ol className="text-sm space-y-2 list-decimal list-inside">
              <li>
                Create a bot by messaging{" "}
                <a
                  href="https://t.me/BotFather"
                  className="text-blue-600 underline"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  @BotFather
                </a>{" "}
                on Telegram
              </li>
              <li>Send /newbot and follow the instructions to get your bot token</li>
              <li>Set TELEGRAM_BOT_TOKEN environment variable with your bot token</li>
              <li>
                Get your chat ID by:
                <ul className="ml-4 mt-1 space-y-1 list-disc list-inside">
                  <li>Message your bot directly, or</li>
                  <li>Add the bot to a group and get the group chat ID</li>
                  <li>
                    Visit: https://api.telegram.org/bot22472066/getUpdates to see recent messages and get the
                    chat ID
                  </li>
                </ul>
              </li>
              <li>Set TELEGRAM_CHAT_ID environment variable with your chat ID</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
