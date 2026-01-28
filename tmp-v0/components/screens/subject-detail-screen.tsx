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
import { ArrowLeft, Plus, Folder, FileText, ChevronRight, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function SubjectDetailScreen() {
  const {
    subjects,
    currentSubjectId,
    addFolder,
    deleteFolder,
    setCurrentScreen,
    setCurrentFolderId,
  } = useAppStore()

  const subject = subjects.find((s) => s.id === currentSubjectId)
  const [open, setOpen] = useState(false)
  const [newFolderName, setNewFolderName] = useState("")
  const [folderType, setFolderType] = useState<"materials" | "examples">("materials")

  if (!subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">과목을 찾을 수 없습니다</p>
      </div>
    )
  }

  const handleAddFolder = () => {
    if (newFolderName.trim() && currentSubjectId) {
      addFolder(currentSubjectId, newFolderName.trim(), folderType)
      setNewFolderName("")
      setFolderType("materials")
      setOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setCurrentScreen("subjects")}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground mb-3 -ml-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">뒤로</span>
          </button>
          <div className="flex items-center gap-3">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", subject.color)}>
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">{subject.name}</h1>
              <p className="text-sm text-muted-foreground">
                {subject.folders.length}개 폴더
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6">
        {/* Add Folder Button */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full h-12 mb-6 border-dashed bg-transparent">
              <Plus className="w-4 h-4 mr-2" />
              새 폴더 추가
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-sm rounded-2xl">
            <DialogHeader>
              <DialogTitle>새 폴더 추가</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="folder-name">폴더 이름</Label>
                <Input
                  id="folder-name"
                  placeholder="폴더 이름을 입력하세요"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label>폴더 유형</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFolderType("materials")}
                    className={cn(
                      "p-3 rounded-lg border text-sm font-medium transition-colors",
                      folderType === "materials"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:bg-secondary"
                    )}
                  >
                    자료 폴더
                  </button>
                  <button
                    onClick={() => setFolderType("examples")}
                    className={cn(
                      "p-3 rounded-lg border text-sm font-medium transition-colors",
                      folderType === "examples"
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:bg-secondary"
                    )}
                  >
                    예제 폴더
                  </button>
                </div>
              </div>
              <Button onClick={handleAddFolder} className="w-full h-11 mt-2">
                추가하기
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Folders */}
        {subject.folders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Folder className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">폴더가 없습니다</h3>
            <p className="text-sm text-muted-foreground">
              새 폴더를 추가하여 자료를 정리하세요
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {subject.folders.map((folder) => (
              <Card key={folder.id} className="bg-card border-border overflow-hidden">
                <CardContent className="p-0">
                  <div
                    className="flex items-center gap-4 p-4 cursor-pointer hover:bg-secondary/30 transition-colors"
                    onClick={() => {
                      setCurrentFolderId(folder.id)
                      setCurrentScreen("folder-detail")
                    }}
                  >
                    <div className={cn(
                      "w-11 h-11 rounded-lg flex items-center justify-center",
                      folder.type === "materials" ? "bg-primary/10" : "bg-accent/10"
                    )}>
                      <Folder className={cn(
                        "w-5 h-5",
                        folder.type === "materials" ? "text-primary" : "text-accent"
                      )} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{folder.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {folder.pdfs.length}개 파일 · {folder.type === "materials" ? "자료" : "예제"}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="border-t border-border px-4 py-2 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        if (currentSubjectId) {
                          deleteFolder(currentSubjectId, folder.id)
                        }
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
