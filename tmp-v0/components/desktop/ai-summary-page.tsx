"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sparkles,
  FileText,
  Clock,
  Copy,
  Check,
} from "lucide-react"

export function AISummaryPage() {
  const { summaryHistory, addSummary } = useAppStore()
  
  const [summaryInput, setSummaryInput] = useState("")
  const [summaryOutput, setSummaryOutput] = useState("")
  const [isSummarizing, setIsSummarizing] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleSummarize = async () => {
    if (!summaryInput.trim()) return
    setIsSummarizing(true)
    
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    const mockSummary = `요약 결과:\n\n입력하신 텍스트의 핵심 내용을 분석한 결과입니다.\n\n• 주요 개념: 텍스트에서 추출된 핵심 개념들\n• 핵심 포인트: 가장 중요한 정보 요약\n• 결론: 전체 내용의 간략한 정리\n\n원문 길이: ${summaryInput.length}자\n요약 완료 시간: ${new Date().toLocaleTimeString("ko-KR")}`
    
    setSummaryOutput(mockSummary)
    addSummary(summaryInput, mockSummary)
    setIsSummarizing(false)
  }

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-foreground">텍스트 요약</h1>
              <Badge className="bg-accent/10 text-accent border-accent/20">
                Phase 2
              </Badge>
            </div>
            <p className="text-muted-foreground">
              AI를 활용하여 긴 텍스트를 핵심만 요약합니다
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input/Output Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">텍스트 입력</CardTitle>
              <CardDescription>
                요약하고 싶은 텍스트를 입력하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="여기에 텍스트를 입력하세요... (예: 강의 노트, 교재 내용, 논문 등)"
                value={summaryInput}
                onChange={(e) => setSummaryInput(e.target.value)}
                className="min-h-[200px] resize-none"
              />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {summaryInput.length}자
                </span>
                <Button
                  onClick={handleSummarize}
                  disabled={!summaryInput.trim() || isSummarizing}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  {isSummarizing ? (
                    <>처리 중...</>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      요약하기
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {summaryOutput && (
            <Card className="border-accent/20 bg-accent/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  요약 결과
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(summaryOutput, "summary")}
                >
                  {copiedId === "summary" ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  복사
                </Button>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-wrap text-foreground">
                  {summaryOutput}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* History Panel */}
        <div>
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5" />
                요약 기록
              </CardTitle>
            </CardHeader>
            <CardContent>
              {summaryHistory.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">
                    아직 요약 기록이 없습니다
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {summaryHistory.slice().reverse().map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSummaryInput(item.inputText)
                          setSummaryOutput(item.summary)
                        }}
                        className="w-full text-left p-3 rounded-lg border border-border hover:border-accent/50 hover:bg-accent/5 transition-all"
                      >
                        <p className="text-sm font-medium text-foreground line-clamp-2">
                          {item.inputText.slice(0, 100)}...
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(item.createdAt).toLocaleString("ko-KR")}
                        </p>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
