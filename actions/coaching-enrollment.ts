"use server"

import { sendToTelegram } from "@/lib/telegram"

export async function submitCoachingEnrollment(prevState: any, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string
    const course = formData.get("course") as string
    const education = formData.get("education") as string
    const experience = formData.get("experience") as string

    // Validate required fields
    if (!name || !phone || !course) {
      return {
        success: false,
        message: "Please fill in all required fields / অনুগ্রহ করে সমস্ত প্রয়োজনীয় ক্ষেত্র পূরণ করুন",
      }
    }

    // Format message for Telegram
    const message = `
🎓 <b>New Coaching Enrollment / নতুন কোচিং ভর্তি</b>

👤 <b>Name / নাম:</b> ${name}
📱 <b>Phone / ফোন:</b> ${phone}
📧 <b>Email / ইমেইল:</b> ${email || "Not provided / প্রদান করা হয়নি"}
📚 <b>Course / কোর্স:</b> ${course}
🎓 <b>Education / শিক্ষা:</b> ${education || "Not provided / প্রদান করা হয়নি"}
💼 <b>Experience / অভিজ্ঞতা:</b> ${experience || "Not provided / প্রদান করা হয়নি"}

📅 <b>Submitted / জমা দেওয়া:</b> ${new Date().toLocaleString("en-BD", { timeZone: "Asia/Dhaka" })}
    `.trim()

    try {
      await sendToTelegram(message, "coaching")
      console.log("Coaching enrollment sent to Telegram successfully")

      return {
        success: true,
        message:
          "Enrollment submitted successfully! We will contact you soon. / ভর্তির আবেদন সফলভাবে জমা দেওয়া হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
      }
    } catch (telegramError) {
      console.error("Failed to send to Telegram:", telegramError)

      return {
        success: true,
        message:
          "Enrollment submitted successfully! We will contact you soon. / ভর্তির আবেদন সফলভাবে জমা দেওয়া হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
      }
    }
  } catch (error) {
    console.error("Error submitting coaching enrollment:", error)
    return {
      success: false,
      message: "Failed to submit enrollment. Please try again. / ভর্তির আবেদন জমা দিতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।",
    }
  }
}
