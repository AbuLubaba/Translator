"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

export interface LanguageData {
  [key: string]: string
}

interface MultilingualCardProps {
  data: LanguageData
  title?: string
  description?: string
}

export function MultilingualCard({
  data,
  title = "Multilingual Content",
  description = "View content in different languages",
}: MultilingualCardProps) {
  const languages = Object.entries(data)
  const firstLanguage = languages[0]?.[0] || "English"

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={firstLanguage} className="w-full">
          <TabsList className="grid w-full gap-2 grid-cols-5 lg:grid-cols-5 min-h-fit">
            {languages.map(([lang]) => (
              <TabsTrigger key={lang} value={lang} className="text-xs sm:text-sm">
                {lang}
              </TabsTrigger>
            ))}
          </TabsList>

          {languages.map(([lang, text]) => (
            <TabsContent key={lang} value={lang} className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {/* <Badge variant="secondary">{lang}</Badge> */}
                  {/* <span className="text-xs text-muted-foreground">{text.length} characters</span> */}
                </div>
                <div className="rounded-lg bg-muted p-6 min-h-24 flex items-center">
                  <p className="text-lg font-medium leading-relaxed text-balance">{text}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {lang === "Hinglish" ? "Hindi written in Roman script" : `Native text in ${lang}`}
                </p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
