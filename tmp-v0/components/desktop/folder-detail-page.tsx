"use client"

import React from "react"

import { useRef } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  FolderOpen,
  FileText,
  Upload,
  MoreVertical,
  Trash2,
  Eye,
  Download,
} from "lucide-react"

export function FolderDetailPage() {
  const {
    subjects,
    currentSubjectId,
    currentFolderId,
    setCurrentScreen,
    addPDF,
    deletePDF,
    setCurrentPdfId,
  } = useAppStore()

  const fileInputRef = useRef<HTMLInputElement>(null)

  const subject = subjects.find((s) => s.id === currentSubjectId)
  const folder = subject?.folders.find((f) => f.id === currentFolderId)

  if (!subject || !folder) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">폴더를 찾을 수 없습니다</p>
        <Button onClick={() => setCurrentScreen("subjects")} className="mt-4">
          과목 목록으로 돌아가기
        </Button>
      </div>
    )
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && currentSubjectId && currentFolderId) {
      Array.from(files).forEach((file) => {
        addPDF(currentSubjectId, currentFolderId, {
          name: file.name,
          uploadedAt: new Date(),
          size: `${(file.size / 1024).toFixed(1)} KB`,
        })
      })
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleViewPdf = (pdfId: string) => {
    setCurrentPdfId(pdfId)
    setCurrentScreen("pdf-viewer")
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentScreen("subject-detail")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-4 flex-1">
          <div
            className={cn(
              "w-14 h-14 rounded-xl flex items-center justify-center",
              folder.type === "materials" ? "bg-primary/10" : "bg-accent/10"
            )}
          >
            {folder.type === "materials" ? (
              <FolderOpen className="h-7 w-7 text-primary" />
            ) : (
              <FileText className="h-7 w-7 text-accent" />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{folder.name}</h1>
            <p className="text-muted-foreground mt-1">
              {subject.name} · {folder.pdfs.length} 자료
            </p>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          multiple
          onChange={handleFileUpload}
          className="hidden"
        />
        <Button onClick={() => fileInputRef.current?.click()}>
          <Upload className="h-4 w-4 mr-2" />
          PDF 업로드
        </Button>
      </div>

      {/* PDF Table */}
      {folder.pdfs.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <FileText className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              업로드된 자료가 없습니다
            </h3>
            <p className="text-muted-foreground mb-6">
              PDF 파일을 업로드하여 학습 자료를 관리하세요
            </p>
            <Button onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-4 w-4 mr-2" />
              첫 번째 PDF 업로드하기
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>파일명</TableHead>
                <TableHead>크기</TableHead>
                <TableHead>업로드 날짜</TableHead>
                <TableHead className="w-20">작업</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {folder.pdfs.map((pdf, index) => (
                <TableRow key={pdf.id}>
                  <TableCell className="text-muted-foreground">
                    {index + 1}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-destructive" />
                      </div>
                      <span className="font-medium">{pdf.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{pdf.size}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(pdf.uploadedAt).toLocaleDateString("ko-KR")}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewPdf(pdf.id)}>
                          <Eye className="h-4 w-4 mr-2" />
                          보기
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          다운로드
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => {
                            if (currentSubjectId && currentFolderId) {
                              deletePDF(currentSubjectId, currentFolderId, pdf.id)
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  )
}
