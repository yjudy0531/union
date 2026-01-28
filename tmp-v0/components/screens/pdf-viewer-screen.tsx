"use client"

import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ZoomIn, ZoomOut, Download, FileText } from "lucide-react"

export function PdfViewerScreen() {
  const { subjects, currentSubjectId, currentFolderId, currentPdfId, setCurrentScreen } = useAppStore()

  const subject = subjects.find((s) => s.id === currentSubjectId)
  const folder = subject?.folders.find((f) => f.id === currentFolderId)
  const pdf = folder?.pdfs.find((p) => p.id === currentPdfId)

  if (!pdf) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">PDF를 찾을 수 없습니다</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-3">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentScreen("folder-detail")}
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-medium text-foreground truncate max-w-[200px]">
              {pdf.name}
            </h1>
            <div className="w-5" />
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="bg-card border-b border-border px-4 py-2">
        <div className="max-w-md mx-auto flex items-center justify-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground px-2">100%</span>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <div className="w-px h-4 bg-border mx-2" />
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* PDF Content (Placeholder) */}
      <div className="flex-1 bg-muted/50 overflow-auto">
        <div className="max-w-md mx-auto p-6">
          <div className="bg-card rounded-lg shadow-sm border border-border min-h-[500px] flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
              <FileText className="w-10 h-10 text-destructive" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">{pdf.name}</h2>
            <p className="text-sm text-muted-foreground mb-4">
              {pdf.size}
            </p>
            <div className="bg-secondary/50 rounded-lg p-4 w-full">
              <p className="text-sm text-muted-foreground">
                PDF 뷰어가 여기에 표시됩니다.
                <br />
                실제 구현 시 react-pdf 또는
                <br />
                PDF.js를 사용하여 렌더링합니다.
              </p>
            </div>
          </div>

          {/* Page Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button variant="outline" size="sm" disabled>
              이전
            </Button>
            <span className="text-sm text-muted-foreground">1 / 10</span>
            <Button variant="outline" size="sm">
              다음
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
