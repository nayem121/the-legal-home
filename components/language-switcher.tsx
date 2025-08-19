"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center space-x-1">
      <Button
        variant={language === "bn" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("bn")}
        className={`text-xs ${
          language === "bn" ? "bg-amber-600 hover:bg-amber-700 text-white" : "hover:bg-amber-50 hover:text-amber-600"
        }`}
      >
        বাং
      </Button>
      <Button
        variant={language === "en" ? "default" : "ghost"}
        size="sm"
        onClick={() => setLanguage("en")}
        className={`text-xs ${
          language === "en" ? "bg-amber-600 hover:bg-amber-700 text-white" : "hover:bg-amber-50 hover:text-amber-600"
        }`}
      >
        EN
      </Button>
    </div>
  )
}
