"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { submitCoachingEnrollment } from "@/actions/coaching-enrollment"
import { useActionState } from "react"
import { BookOpen, Loader2 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function CoachingEnrollmentForm() {
  const { t } = useLanguage()
  const [state, action, isPending] = useActionState(submitCoachingEnrollment, null)
  const [selectedCourse, setSelectedCourse] = useState("")

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <BookOpen className="h-8 w-8 text-amber-600 mx-auto mb-2" />
        <CardTitle>{t("enrollInProgram")}</CardTitle>
        <CardDescription>{t("enrollFormDescription")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t("fullName")} *</Label>
              <Input id="name" name="name" placeholder={t("fullName")} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("phoneNumber")} *</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+880XXXXXXXXX" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t("emailAddress")}</Label>
            <Input id="email" name="email" type="email" placeholder="your.email@example.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="course">{t("selectCourse")} *</Label>
            <Select name="course" value={selectedCourse} onValueChange={setSelectedCourse} required>
              <SelectTrigger>
                <SelectValue placeholder={t("chooseCourse")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bar-preliminary">{t("barPreliminary")}</SelectItem>
                <SelectItem value="bar-written">{t("barWritten")}</SelectItem>
                <SelectItem value="bar-complete">{t("barComplete")}</SelectItem>
                <SelectItem value="bjs-preliminary">{t("bjsPreliminary")}</SelectItem>
                <SelectItem value="bjs-written">{t("bjsWritten")}</SelectItem>
                <SelectItem value="bjs-complete">{t("bjsComplete")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="education">{t("educationalBackground")}</Label>
            <Input id="education" name="education" placeholder="e.g., LLB from Dhaka University" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience">{t("previousExperience")}</Label>
            <Textarea id="experience" name="experience" placeholder={t("experiencePlaceholder")} rows={3} />
          </div>

          {state && (
            <div
              className={`p-3 rounded-md text-sm ${
                state.success
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {state.message}
            </div>
          )}

          <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("submitting")}
              </>
            ) : (
              t("submitEnrollment")
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
