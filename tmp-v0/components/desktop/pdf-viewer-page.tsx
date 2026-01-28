"use client"

import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  FileText,
  ZoomIn,
  ZoomOut,
  Download,
  Maximize2,
} from "lucide-react"

export function PdfViewerPage() {
  const {
    subjects,
    currentSubjectId,
    currentFolderId,
    currentPdfId,
    setCurrentScreen,
    setCurrentPdfId,
  } = useAppStore()

  const subject = subjects.find((s) => s.id === currentSubjectId)
  const folder = subject?.folders.find((f) => f.id === currentFolderId)
  const currentPdf = folder?.pdfs.find((p) => p.id === currentPdfId)

  if (!subject || !folder || !currentPdf) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground">PDF를 찾을 수 없습니다</p>
        <Button onClick={() => setCurrentScreen("folder-detail")} className="mt-4">
          폴더로 돌아가기
        </Button>
      </div>
    )
  }

  return (
    <div className="h-screen flex">
      {/* Sidebar - File List */}
      <div className="w-72 border-r border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentScreen("folder-detail")}
            className="w-full justify-start"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {folder.name}으로 돌아가기
          </Button>
        </div>
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">파일 목록</h3>
          <p className="text-xs text-muted-foreground">{folder.pdfs.length} 파일</p>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {folder.pdfs.map((pdf) => (
              <button
                key={pdf.id}
                onClick={() => setCurrentPdfId(pdf.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors",
                  pdf.id === currentPdfId
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <FileText className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm truncate">{pdf.name}</span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Viewer */}
      <div className="flex-1 flex flex-col bg-muted/30">
        {/* Toolbar */}
        <div className="h-14 border-b border-border bg-card flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-destructive" />
            <span className="font-medium text-foreground">{currentPdf.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground px-2">100%</span>
            <Button variant="outline" size="icon">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <div className="w-px h-6 bg-border mx-2" />
            <Button variant="outline" size="icon">
              <Maximize2 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Viewer Area */}
        <div className="flex-1 flex items-center justify-center p-8">
          <Card className="w-full max-w-4xl aspect-[3/4] shadow-lg">
            <CardContent className="h-full flex flex-col items-center justify-center text-center">
              <FileText className="h-24 w-24 text-muted-foreground/30 mb-6" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                PDF 뷰어
              </h3>
              <p className="text-muted-foreground max-w-md">
                {currentPdf.name} 파일이 여기에 표시됩니다.
                <br />
                실제 구현 시 PDF.js 또는 유사한 라이브러리를 사용하여 PDF를 렌더링합니다.
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <span>크기: {currentPdf.size}</span>
                <span>·</span>
                <span>업로드: {new Date(currentPdf.uploadedAt).toLocaleDateString("ko-KR")}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
