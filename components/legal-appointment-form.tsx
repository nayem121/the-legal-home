"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { submitLegalAppointment } from "@/actions/legal-appointment"
import { useActionState } from "react"
import { Scale, Loader2 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function LegalAppointmentForm() {
  const { t } = useLanguage()
  const [state, action, isPending] = useActionState(submitLegalAppointment, null)
  const [selectedService, setSelectedService] = useState("")

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <Scale className="h-8 w-8 text-amber-600 mx-auto mb-2" />
        <CardTitle>{t("scheduleConsultation")}</CardTitle>
        <CardDescription>{t("appointmentFormDescription")}</CardDescription>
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
            <Label htmlFor="serviceType">{t("serviceType")} *</Label>
            <Select name="serviceType" value={selectedService} onValueChange={setSelectedService} required>
              <SelectTrigger>
                <SelectValue placeholder={t("selectServiceType")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="civil-property">{t("civilProperty")}</SelectItem>
                <SelectItem value="civil-contract">{t("civilContract")}</SelectItem>
                <SelectItem value="civil-family">{t("civilFamily")}</SelectItem>
                <SelectItem value="civil-commercial">{t("civilCommercial")}</SelectItem>
                <SelectItem value="criminal-defense">{t("criminalDefenseService")}</SelectItem>
                <SelectItem value="criminal-bail">{t("criminalBail")}</SelectItem>
                <SelectItem value="criminal-appeal">{t("criminalAppeal")}</SelectItem>
                <SelectItem value="legal-consultation">{t("generalConsultation")}</SelectItem>
                <SelectItem value="documentation">{t("documentation")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="preferredDate">{t("preferredDate")}</Label>
              <Input id="preferredDate" name="preferredDate" type="date" min={new Date().toISOString().split("T")[0]} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferredTime">{t("preferredTime")}</Label>
              <Select name="preferredTime">
                <SelectTrigger>
                  <SelectValue placeholder={t("selectTime")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="09:00">{t("time9am")}</SelectItem>
                  <SelectItem value="10:00">{t("time10am")}</SelectItem>
                  <SelectItem value="11:00">{t("time11am")}</SelectItem>
                  <SelectItem value="14:00">{t("time2pm")}</SelectItem>
                  <SelectItem value="15:00">{t("time3pm")}</SelectItem>
                  <SelectItem value="16:00">{t("time4pm")}</SelectItem>
                  <SelectItem value="17:00">{t("time5pm")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">{t("caseDescription")}</Label>
            <Textarea id="description" name="description" placeholder={t("caseDescriptionPlaceholder")} rows={4} />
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
              t("requestAppointment")
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
