"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { BookOpen, Plus, MoreVertical, Trash2, FolderOpen, FileText } from "lucide-react"

const colorOptions = [
  { value: "bg-blue-500", label: "파랑" },
  { value: "bg-emerald-500", label: "초록" },
  { value: "bg-amber-500", label: "주황" },
  { value: "bg-rose-500", label: "빨강" },
  { value: "bg-violet-500", label: "보라" },
  { value: "bg-cyan-500", label: "청록" },
]

export function SubjectsPage() {
  const { subjects, addSubject, deleteSubject, setCurrentSubjectId, setCurrentScreen } = useAppStore()
  const [newSubjectName, setNewSubjectName] = useState("")
  const [newSubjectColor, setNewSubjectColor] = useState("bg-blue-500")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleAddSubject = () => {
    if (newSubjectName.trim()) {
      addSubject(newSubjectName.trim(), newSubjectColor)
      setNewSubjectName("")
      setNewSubjectColor("bg-blue-500")
      setIsDialogOpen(false)
    }
  }

  const handleSubjectClick = (subjectId: string) => {
    setCurrentSubjectId(subjectId)
    setCurrentScreen("subject-detail")
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">과목 관리</h1>
          <p className="text-muted-foreground mt-1">
            과목별로 학습 자료를 체계적으로 관리하세요
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              새 과목 추가
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>새 과목 추가</DialogTitle>
              <DialogDescription>
                새로운 과목을 추가하고 자료를 관리하세요
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="subjectName">과목 이름</Label>
                <Input
                  id="subjectName"
                  placeholder="예: 수학, 물리학, 영어"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>색상 선택</Label>
                <div className="flex gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setNewSubjectColor(color.value)}
                      className={cn(
                        "w-10 h-10 rounded-lg transition-all",
                        color.value,
                        newSubjectColor === color.value
                          ? "ring-2 ring-offset-2 ring-primary"
                          : "opacity-70 hover:opacity-100"
                      )}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>
              <Button onClick={handleAddSubject} className="w-full">
                추가하기
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Subject Grid */}
      {subjects.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <BookOpen className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              등록된 과목이 없습니다
            </h3>
            <p className="text-muted-foreground mb-6">
              새 과목을 추가하여 학습 자료를 관리해보세요
            </p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              첫 번째 과목 추가하기
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => {
            const totalPdfs = subject.folders.reduce((acc, f) => acc + f.pdfs.length, 0)
            
            return (
              <Card
                key={subject.id}
                className="group cursor-pointer hover:shadow-md transition-all"
                onClick={() => handleSubjectClick(subject.id)}
              >
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center",
                        subject.color
                      )}
                    >
                      <BookOpen className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{subject.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(subject.createdAt).toLocaleDateString("ko-KR")} 생성
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteSubject(subject.id)
                        }}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <FolderOpen className="h-4 w-4" />
                      <span>{subject.folders.length} 폴더</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>{totalPdfs} 자료</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
