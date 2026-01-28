"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

export function MainAISection() {
  return (
    <Card className="border-accent/20 bg-accent/5">
      <CardHeader>
        <div className="flex items-center gap-2">
          <CardTitle className="text-xl font-semibold">AI 요약</CardTitle>
          <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
            Phase 2
          </Badge>
        </div>
        <CardDescription>
          긴 텍스트를 AI로 요약하여 핵심만 빠르게 파악하세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild className="w-full">
          <Link href="/ai/summarize">
            <Sparkles className="h-4 w-4 mr-2" />
            AI 요약 사용하기
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
