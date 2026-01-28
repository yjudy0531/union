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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  BookOpen,
  FolderOpen,
  FolderPlus,
  MoreVertical,
  Trash2,
  FileText,
} from "lucide-react"

export function SubjectDetailPage() {
  const {
    subjects,
    currentSubjectId,
    setCurrentScreen,
    addFolder,
    deleteFolder,
    setCurrentFolderId,
  } = useAppStore()

  const [newFolderName, setNewFolderName] = useState("")
  const [newFolderType, setNewFolderType] = useState<"materials" | "examples">("materials")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const subject = subjects.find((s) => s.id === currentSubjectId)

  if (!subject) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">과목을 찾을 수 없습니다</p>
        <Button onClick={() => setCurrentScreen("subjects")} className="mt-4">
          과목 목록으로 돌아가기
        </Button>
      </div>
    )
  }

  const handleAddFolder = () => {
    if (newFolderName.trim() && currentSubjectId) {
      addFolder(currentSubjectId, newFolderName.trim(), newFolderType)
      setNewFolderName("")
      setNewFolderType("materials")
      setIsDialogOpen(false)
    }
  }

  const handleFolderClick = (folderId: string) => {
    setCurrentFolderId(folderId)
    setCurrentScreen("folder-detail")
  }

  const materialsFolder = subject.folders.filter((f) => f.type === "materials")
  const examplesFolder = subject.folders.filter((f) => f.type === "examples")

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen("subjects")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-4 flex-1">
          <div
            className={cn(
              "w-14 h-14 rounded-xl flex items-center justify-center",
              subject.color
            )}
          >
            <BookOpen className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{subject.name}</h1>
            <p className="text-muted-foreground mt-1">
              {subject.folders.length} 폴더 ·{" "}
              {subject.folders.reduce((acc, f) => acc + f.pdfs.length, 0)} 자료
            </p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <FolderPlus className="h-4 w-4 mr-2" />
              새 폴더 추가
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>새 폴더 추가</DialogTitle>
              <DialogDescription>
                새로운 폴더를 추가하여 자료를 정리하세요
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="folderName">폴더 이름</Label>
                <Input
                  id="folderName"
                  placeholder="예: Chapter 1, 중간고사 자료"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>폴더 유형</Label>
                <Select
                  value={newFolderType}
                  onValueChange={(v) => setNewFolderType(v as "materials" | "examples")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="materials">자료 폴더</SelectItem>
                    <SelectItem value="examples">예제 폴더</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddFolder} className="w-full">
                추가하기
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Folders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Materials Section */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-primary" />
            자료 폴더
          </h2>
          {materialsFolder.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <FolderOpen className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">자료 폴더가 없습니다</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {materialsFolder.map((folder) => (
                <Card
                  key={folder.id}
                  className="group cursor-pointer hover:shadow-md transition-all"
                  onClick={() => handleFolderClick(folder.id)}
                >
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <FolderOpen className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{folder.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {folder.pdfs.length} 자료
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
                              if (currentSubjectId) {
                                deleteFolder(currentSubjectId, folder.id)
                              }
                            }}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            삭제
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Examples Section */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            예제 폴더
          </h2>
          {examplesFolder.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">예제 폴더가 없습니다</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {examplesFolder.map((folder) => (
                <Card
                  key={folder.id}
                  className="group cursor-pointer hover:shadow-md transition-all"
                  onClick={() => handleFolderClick(folder.id)}
                >
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                          <FileText className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{folder.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {folder.pdfs.length} 자료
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
                              if (currentSubjectId) {
                                deleteFolder(currentSubjectId, folder.id)
                              }
                            }}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            삭제
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
