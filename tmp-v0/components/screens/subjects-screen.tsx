"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, FileText, ChevronRight, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

const colorOptions = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-purple-500",
  "bg-cyan-500",
  "bg-orange-500",
  "bg-indigo-500",
]

export function SubjectsScreen() {
  const { subjects, addSubject, deleteSubject, setCurrentScreen, setCurrentSubjectId } = useAppStore()
  const [open, setOpen] = useState(false)
  const [newSubjectName, setNewSubjectName] = useState("")
  const [selectedColor, setSelectedColor] = useState(colorOptions[0])

  const handleAddSubject = () => {
    if (newSubjectName.trim()) {
      addSubject(newSubjectName.trim(), selectedColor)
      setNewSubjectName("")
      setSelectedColor(colorOptions[0])
      setOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">과목</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {subjects.length}개의 과목
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="h-9">
                <Plus className="w-4 h-4 mr-1" />
                추가
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-sm rounded-2xl">
              <DialogHeader>
                <DialogTitle>새 과목 추가</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="subject-name">과목 이름</Label>
                  <Input
                    id="subject-name"
                    placeholder="예: 수학, 물리학"
                    value={newSubjectName}
                    onChange={(e) => setNewSubjectName(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label>색상 선택</Label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          "w-10 h-10 rounded-lg transition-all",
                          color,
                          selectedColor === color && "ring-2 ring-offset-2 ring-foreground"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <Button onClick={handleAddSubject} className="w-full h-11 mt-2">
                  추가하기
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6">
        {subjects.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">과목이 없습니다</h3>
            <p className="text-sm text-muted-foreground">
              새 과목을 추가하여 학습 자료를 정리하세요
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {subjects.map((subject) => (
              <Card
                key={subject.id}
                className="bg-card border-border overflow-hidden"
              >
                <CardContent className="p-0">
                  <div
                    className="flex items-center gap-4 p-4 cursor-pointer hover:bg-secondary/30 transition-colors"
                    onClick={() => {
                      setCurrentSubjectId(subject.id)
                      setCurrentScreen("subject-detail")
                    }}
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", subject.color)}>
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{subject.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {subject.folders.length}개 폴더 · {subject.folders.reduce((acc, f) => acc + f.pdfs.length, 0)}개 자료
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="border-t border-border px-4 py-2 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteSubject(subject.id)
                      }}
                      className="text-xs text-destructive hover:text-destructive/80 flex items-center gap-1 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      삭제
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
