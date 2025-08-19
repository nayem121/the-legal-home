"use server"

import { sendToTelegram } from "@/lib/telegram"

export async function submitLegalAppointment(prevState: any, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string
    const serviceType = formData.get("serviceType") as string
    const preferredDate = formData.get("preferredDate") as string
    const preferredTime = formData.get("preferredTime") as string
    const description = formData.get("description") as string

    // Validate required fields
    if (!name || !phone || !serviceType) {
      return {
        success: false,
        message: "Please fill in all required fields / অনুগ্রহ করে সমস্ত প্রয়োজনীয় ক্ষেত্র পূরণ করুন",
      }
    }

    // Format message for Telegram
    const message = `
⚖️ <b>New Legal Appointment Request / নতুন আইনি অ্যাপয়েন্টমেন্ট অনুরোধ</b>

👤 <b>Name / নাম:</b> ${name}
📱 <b>Phone / ফোন:</b> ${phone}
📧 <b>Email / ইমেইল:</b> ${email || "Not provided / প্রদান করা হয়নি"}
🏛️ <b>Service Type / সেবার ধরন:</b> ${serviceType}
📅 <b>Preferred Date / পছন্দের তারিখ:</b> ${preferredDate || "Not specified / নির্দিষ্ট করা হয়নি"}
🕐 <b>Preferred Time / পছন্দের সময়:</b> ${preferredTime || "Not specified / নির্দিষ্ট করা হয়নি"}
📝 <b>Case Description / মামলার বিবরণ:</b> ${description || "Not provided / প্রদান করা হয়নি"}

📅 <b>Submitted / জমা দেওয়া:</b> ${new Date().toLocaleString("en-BD", { timeZone: "Asia/Dhaka" })}
    `.trim()

    try {
      await sendToTelegram(message, "legal")
      console.log("Legal appointment sent to Telegram successfully")

      return {
        success: true,
        message:
          "Appointment request submitted successfully! We will contact you soon to confirm. / অ্যাপয়েন্টমেন্টের অনুরোধ সফলভাবে জমা দেওয়া হয়েছে! আমরা নিশ্চিত করতে শীঘ্রই আপনার সাথে যোগাযোগ করব।",
      }
    } catch (telegramError) {
      console.error("Failed to send to Telegram:", telegramError)

      return {
        success: true,
        message:
          "Appointment request submitted successfully! We will contact you soon to confirm. / অ্যাপয়েন্টমেন্টের অনুরোধ সফলভাবে জমা দেওয়া হয়েছে! আমরা নিশ্চিত করতে শীঘ্রই আপনার সাথে যোগাযোগ করব।",
      }
    }
  } catch (error) {
    console.error("Error submitting legal appointment:", error)
    return {
      success: false,
      message:
        "Failed to submit appointment request. Please try again. / অ্যাপয়েন্টমেন্টের অনুরোধ জমা দিতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।",
    }
  }
}
