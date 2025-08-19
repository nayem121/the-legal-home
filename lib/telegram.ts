interface TelegramMessage {
  chat_id: string
  text: string
  parse_mode?: string
}

export async function sendToTelegram(message: string, type: "coaching" | "legal") {
  // Correctly access environment variables by their names
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error("Telegram configuration missing:", {
      hasBotToken: !!botToken,
      hasChatId: !!chatId,
    })
    throw new Error(
      "Telegram configuration missing. Please check TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID environment variables.",
    )
  }

  // ✅ Validate bot token by calling /getMe
  try {
    const botInfoUrl = `https://api.telegram.org/bot${botToken}/getMe`
    const botInfoResponse = await fetch(botInfoUrl)
    const botInfo = await botInfoResponse.json()

    if (!botInfoResponse.ok || !botInfo.ok) {
      console.error("Invalid bot token:", botInfo)
      throw new Error(`Invalid bot token: ${botInfo.description || "Bot token is not valid"}`)
    }

    console.log("Bot info:", botInfo.result)
  } catch (error) {
    console.error("Error validating bot token:", error)
    throw new Error("Invalid bot token. Please check your TELEGRAM_BOT_TOKEN.")
  }

  const telegramMessage: TelegramMessage = {
    chat_id: chatId,
    text: message,
    parse_mode: "HTML",
  }

  const sendMessageUrl = `https://api.telegram.org/bot${botToken}/sendMessage`

  try {
    console.log("Sending message to Telegram:", {
      chatId,
      messageLength: message.length,
      botTokenLength: botToken.length,
    })

    const response = await fetch(sendMessageUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(telegramMessage),
    })

    const responseData = await response.json()

    if (!response.ok || !responseData.ok) {
      console.error("Telegram API error:", {
        status: response.status,
        statusText: response.statusText,
        data: responseData,
        chatId,
        url: sendMessageUrl.replace(botToken, "***"),
      })

      if (response.status === 404) {
        throw new Error("Bot token is invalid or bot doesn't exist. Please check your TELEGRAM_BOT_TOKEN.")
      } else if (responseData.error_code === 400 && responseData.description?.includes("chat not found")) {
        throw new Error("Chat ID is invalid. Please check your TELEGRAM_CHAT_ID.")
      } else if (responseData.error_code === 403) {
        throw new Error("Bot was blocked by the user or bot is not a member of the group chat.")
      } else {
        throw new Error(`Telegram API error: ${responseData.description || "Unknown error"}`)
      }
    }

    console.log("Successfully sent to Telegram:", responseData)
    return responseData
  } catch (error) {
    console.error("Error sending to Telegram:", error)
    throw error
  }
}
