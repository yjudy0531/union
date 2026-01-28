"use client"

import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, CheckSquare } from "lucide-react"

interface MainSummarySectionProps {
  subjectCount: number
  todoCount: number
}

export function MainSummarySection({
  subjectCount,
  todoCount,
}: MainSummarySectionProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">
              등록된 과목
            </p>
            <p className="text-2xl font-bold text-foreground">{subjectCount}개</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
            <CheckSquare className="h-6 w-6 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">
              오늘의 To-Do
            </p>
            <p className="text-2xl font-bold text-foreground">{todoCount}개</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
