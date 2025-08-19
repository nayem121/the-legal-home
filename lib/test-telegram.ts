"use server"

import { sendToTelegram } from "./telegram"

export async function testTelegramConnection() {
  try {
    const testMessage = `
🧪 <b>Test Message from The Legal Home</b>

This is a test message to verify Telegram integration is working correctly.

✅ If you see this message, your Telegram bot is configured properly!

📅 <b>Sent at:</b> ${new Date().toLocaleString("en-BD", { timeZone: "Asia/Dhaka" })}
    `.trim()

    await sendToTelegram(testMessage, "coaching")
    return { success: true, message: "Test message sent successfully! Check your Telegram chat." }
  } catch (error) {
    console.error("Telegram test failed:", error)
    return {
      success: false,
      message: `Test failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    }
  }
}
