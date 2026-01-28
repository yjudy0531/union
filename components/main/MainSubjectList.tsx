"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, FolderOpen, FileText, Plus } from "lucide-react"
import { cn } from "@/lib/utils/cn"

interface Subject {
  id: string
  name: string
  color: string
  folderCount: number
  pdfCount: number
}

interface MainSubjectListProps {
  subjects: Subject[]
}

export function MainSubjectList({ subjects }: MainSubjectListProps) {
  if (subjects.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground mb-4">등록된 과목이 없습니다</p>
          <Button asChild>
            <Link href="/subjects/new">
              <Plus className="h-4 w-4 mr-2" />
              첫 번째 과목 추가하기
            </Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">과목 목록</h2>
        <Button variant="outline" asChild>
          <Link href="/subjects/new">
            <Plus className="h-4 w-4 mr-2" />
            새 과목 추가
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <Link key={subject.id} href={`/subjects/${subject.id}`}>
            <Card className="group cursor-pointer transition-all hover:shadow-md">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      subject.color
                    )}
                  >
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="h-4 w-4" />
                    <span>{subject.folderCount} 폴더</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span>{subject.pdfCount} 자료</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
