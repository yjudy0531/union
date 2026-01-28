"use client"

import React from "react"

import { useRef } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Plus, FileText, Trash2, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

export function FolderDetailScreen() {
  const {
    subjects,
    currentSubjectId,
    currentFolderId,
    addPDF,
    deletePDF,
    setCurrentScreen,
    setCurrentPdfId,
  } = useAppStore()

  const fileInputRef = useRef<HTMLInputElement>(null)
  const subject = subjects.find((s) => s.id === currentSubjectId)
  const folder = subject?.folders.find((f) => f.id === currentFolderId)

  if (!subject || !folder) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">폴더를 찾을 수 없습니다</p>
      </div>
    )
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && currentSubjectId && currentFolderId) {
      Array.from(files).forEach((file) => {
        if (file.type === "application/pdf") {
          addPDF(currentSubjectId, currentFolderId, {
            name: file.name,
            uploadedAt: new Date(),
            size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          })
        }
      })
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => setCurrentScreen("subject-detail")}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground mb-3 -ml-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{subject.name}</span>
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">{folder.name}</h1>
              <p className="text-sm text-muted-foreground">
                {folder.pdfs.length}개 파일
              </p>
            </div>
            <span className={cn(
              "text-xs font-medium px-2 py-1 rounded",
              folder.type === "materials"
                ? "bg-primary/10 text-primary"
                : "bg-accent/10 text-accent"
            )}>
              {folder.type === "materials" ? "자료" : "예제"}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6">
        {/* Upload Button */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          multiple
          onChange={handleFileUpload}
          className="hidden"
        />
        <Button
          variant="outline"
          className="w-full h-12 mb-6 border-dashed bg-transparent"
          onClick={() => fileInputRef.current?.click()}
        >
          <Plus className="w-4 h-4 mr-2" />
          PDF 파일 업로드
        </Button>

        {/* PDF List */}
        {folder.pdfs.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">파일이 없습니다</h3>
            <p className="text-sm text-muted-foreground">
              PDF 파일을 업로드하여 자료를 추가하세요
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {folder.pdfs.map((pdf) => (
              <Card key={pdf.id} className="bg-card border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 p-4">
                    <div className="w-11 h-11 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-destructive" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate">{pdf.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {pdf.size} · {new Date(pdf.uploadedAt).toLocaleDateString("ko-KR")}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-border px-4 py-2 flex justify-between">
                    <button
                      onClick={() => {
                        setCurrentPdfId(pdf.id)
                        setCurrentScreen("pdf-viewer")
                      }}
                      className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 p-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      보기
                    </button>
                    <button
                      onClick={() => {
                        if (currentSubjectId && currentFolderId) {
                          deletePDF(currentSubjectId, currentFolderId, pdf.id)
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
