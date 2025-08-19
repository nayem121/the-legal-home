"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Scale, Users, Award, Phone, Mail, MapPin, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { CoachingEnrollmentForm } from "@/components/coaching-enrollment-form"
import { LegalAppointmentForm } from "@/components/legal-appointment-form"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/contexts/language-context"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Scale className="h-8 w-8 text-amber-600" />
            <span className="text-xl font-bold text-gray-900">The Legal Home</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#home" className="text-sm font-medium hover:text-amber-600 transition-colors">
              {t("home")}
            </Link>
            <Link href="#coaching" className="text-sm font-medium hover:text-amber-600 transition-colors">
              {t("coaching")}
            </Link>
            <Link href="#legal-services" className="text-sm font-medium hover:text-amber-600 transition-colors">
              {t("legalServices")}
            </Link>
            <Link href="#about" className="text-sm font-medium hover:text-amber-600 transition-colors">
              {t("about")}
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-amber-600 transition-colors">
              {t("contact")}
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Button className="bg-amber-600 hover:bg-amber-700">
              <a href="#coaching">{t("getStarted")}</a>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-gray-900">
                    {t("heroTitle")}
                  </h1>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">{t("heroSubtitle")}</p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700" asChild>
                    <a href="#coaching-form">{t("startJourney")}</a>
                  </Button>
                  <Button variant="outline" size="lg">
                    <a href="#coaching">{t("learnMore")}</a>
                  </Button>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>{t("expertFaculty")}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>{t("provenResults")}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>{t("legalPractice")}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/close-up-shot-of-hands.jpeg?height=400&width=600"
                  width="600"
                  height="400"
                  alt="Legal education and practice"
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Coaching Services Section */}
        <section id="coaching" className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                  {t("coachingServices")}
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t("masterExams")}</h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t("coachingDescription")}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <BookOpen className="h-8 w-8 text-amber-600" />
                    <CardTitle>{t("barExamination")}</CardTitle>
                    <CardDescription>{t("barDescription")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("preliminaryPrep")}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("writtenCoaching")}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("mockTests")}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("expertGuidance")}</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <Award className="h-8 w-8 text-amber-600" />
                    <CardTitle>{t("bjsExamination")}</CardTitle>
                    <CardDescription>{t("bjsDescription")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("bjsPrep")}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("writtenStrategy")}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("currentAffairs")}</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{t("interviewPrep")}</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-center">
                <Image
                  src="/Empowering-Legal-Careers.jpeg?height=400&width=400"
                  width="400"
                  height="400"
                  alt="Legal coaching"
                  className="aspect-square overflow-hidden rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Coaching Enrollment Form */}
        <section id="coaching-form" className="py-12 md:py-24 lg:py-32 bg-amber-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">{t("enrollTitle")}</h2>
              <p className="max-w-[600px] text-gray-600 md:text-xl">{t("enrollSubtitle")}</p>
            </div>
            <CoachingEnrollmentForm />
          </div>
        </section>

        {/* Legal Services Section */}
        <section id="legal-services" className="py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                  {t("legalServices")}
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t("professionalPractice")}</h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t("legalServicesDescription")}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
              <Card>
                <CardHeader className="text-center">
                  <Scale className="h-12 w-12 text-amber-600 mx-auto" />
                  <CardTitle>{t("civilLaw")}</CardTitle>
                  <CardDescription>{t("civilDescription")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>{t("propertyDisputes")}</li>
                    <li>{t("contractLaw")}</li>
                    <li>{t("familyMatters")}</li>
                    <li>{t("commercialDisputes")}</li>
                    <li>{t("tortClaims")}</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="text-center">
                  <Users className="h-12 w-12 text-amber-600 mx-auto" />
                  <CardTitle>{t("criminalLaw")}</CardTitle>
                  <CardDescription>{t("criminalDescription")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>{t("criminalDefense")}</li>
                    <li>{t("bailApplications")}</li>
                    <li>{t("appeals")}</li>
                    <li>{t("legalConsultations")}</li>
                    <li>{t("courtRepresentation")}</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="text-center">
                  <BookOpen className="h-12 w-12 text-amber-600 mx-auto" />
                  <CardTitle>{t("legalConsultation")}</CardTitle>
                  <CardDescription>{t("consultationDescription")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>{t("legalDocumentation")}</li>
                    <li>{t("caseAnalysis")}</li>
                    <li>{t("legalOpinions")}</li>
                    <li>{t("complianceAdvice")}</li>
                    <li>{t("preventiveCare")}</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Legal Appointment Form */}
        <section id="appointment-form" className="py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">{t("needAssistance")}</h2>
              <p className="max-w-[600px] text-gray-600 md:text-xl">{t("appointmentSubtitle")}</p>
            </div>
            <LegalAppointmentForm />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <Badge variant="secondary" className="bg-amber-100 text-amber-800 w-fit">
                    {t("aboutUs")}
                  </Badge>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t("empoweringCareers")}</h2>
                  <p className="max-w-[600px] text-gray-600 md:text-xl/relaxed">{t("aboutDescription")}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-amber-600">500+</h3>
                    <p className="text-sm text-gray-600">{t("studentsCoached")}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-amber-600">95%</h3>
                    <p className="text-sm text-gray-600">{t("successRate")}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-amber-600">10+</h3>
                    <p className="text-sm text-gray-600">{t("yearsExperience")}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-amber-600">1000+</h3>
                    <p className="text-sm text-gray-600">{t("casesHandled")}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/students-getting-success.jpeg?height=400&width=600"
                  width="600"
                  height="400"
                  alt="Legal professionals"
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                  {t("contact")}
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t("getInTouch")}</h2>
                <p className="max-w-[600px] text-gray-600 md:text-xl/relaxed">{t("contactDescription")}</p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
              <Card>
                <CardHeader className="text-center">
                  <Phone className="h-8 w-8 text-amber-600 mx-auto" />
                  <CardTitle>{t("phone")}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600">{t("phoneDescription")}</p>
                  <p className="font-semibold">+880-183-7700038</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="text-center">
                  <Mail className="h-8 w-8 text-amber-600 mx-auto" />
                  <CardTitle>{t("email")}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600">{t("emailDescription")}</p>
                  <p className="font-semibold">info@thelegalhome.com</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="text-center">
                  <MapPin className="h-8 w-8 text-amber-600 mx-auto" />
                  <CardTitle>{t("office")}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600">{t("officeDescription")}</p>
                  <p className="font-semibold">Chawkbazar, Chattogram, Bangladesh</p>
                </CardContent>
              </Card>
            </div>
            <div className="flex justify-center">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700" asChild>
                <a href="#appointment-form">{t("scheduleConsultation")}</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="grid gap-8 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Scale className="h-6 w-6 text-amber-600" />
                <span className="text-lg font-bold">The Legal Home</span>
              </div>
              <p className="text-sm text-gray-600">{t("footerDescription")}</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">{t("coaching")}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="#" className="hover:text-amber-600">
                    {t("barExam")}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-600">
                    {t("bjsPreparation")}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-600">
                    {t("mockTestsFooter")}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-600">
                    {t("studyMaterials")}
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">{t("legalServicesFooter")}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="#legal-services" className="hover:text-amber-600">
                    {t("civilLawFooter")}
                  </Link>
                </li>
                <li>
                  <Link href="#legal-services" className="hover:text-amber-600">
                    {t("criminalLawFooter")}
                  </Link>
                </li>
                <li>
                  <Link href="#appointment-form" className="hover:text-amber-600">
                    {t("consultationFooter")}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-600">
                    {t("documentationFooter")}
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">{t("contact")}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>+880-183-7700038</li>
                <li>info@thelegalhome.com</li>
                <li>Chawkbazar, Chattogram, Bangladesh</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} The Legal Home. {t("allRightsReserved")}
            </p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <Link href="#" className="text-xs text-gray-600 hover:text-amber-600">
                {t("privacyPolicy")}
              </Link>
              <Link href="#" className="text-xs text-gray-600 hover:text-amber-600">
                {t("termsOfService")}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
