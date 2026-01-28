"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Lightbulb,
  Send,
  Clock,
  Copy,
  Check,
} from "lucide-react"

export function AISolvePage() {
  const { problemLogs, addProblemLog } = useAppStore()
  
  const [problemInput, setProblemInput] = useState("")
  const [solutionOutput, setSolutionOutput] = useState("")
  const [isSolving, setIsSolving] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleSolve = async () => {
    if (!problemInput.trim()) return
    setIsSolving(true)
    
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    const mockSolution = `문제 풀이 결과:\n\n[문제 분석]\n입력하신 문제를 분석했습니다.\n\n[풀이 과정]\n1. 첫 번째 단계: 문제의 조건을 파악합니다.\n2. 두 번째 단계: 필요한 공식이나 개념을 적용합니다.\n3. 세 번째 단계: 계산을 수행합니다.\n\n[최종 답]\n문제에 대한 답변입니다.\n\n[추가 설명]\n이 문제를 풀 때 주의해야 할 점과 관련 개념에 대한 설명입니다.`
    
    setSolutionOutput(mockSolution)
    addProblemLog(problemInput, mockSolution)
    setIsSolving(false)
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
            <Lightbulb className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-foreground">문제 풀이</h1>
              <Badge className="bg-accent/10 text-accent border-accent/20">
                Phase 2
              </Badge>
            </div>
            <p className="text-muted-foreground">
              AI가 문제를 분석하고 단계별 풀이를 제공합니다
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input/Output Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">문제 입력</CardTitle>
              <CardDescription>
                풀이가 필요한 문제를 입력하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="여기에 문제를 입력하세요... (예: 수학 문제, 물리 문제, 프로그래밍 문제 등)"
                value={problemInput}
                onChange={(e) => setProblemInput(e.target.value)}
                className="min-h-[200px] resize-none"
              />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {problemInput.length}자
                </span>
                <Button
                  onClick={handleSolve}
                  disabled={!problemInput.trim() || isSolving}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  {isSolving ? (
                    <>처리 중...</>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      풀이 요청
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {solutionOutput && (
            <Card className="border-accent/20 bg-accent/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-accent" />
                  풀이 결과
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(solutionOutput, "solution")}
                >
                  {copiedId === "solution" ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  복사
                </Button>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-wrap text-foreground">
                  {solutionOutput}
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
                풀이 기록
              </CardTitle>
            </CardHeader>
            <CardContent>
              {problemLogs.length === 0 ? (
                <div className="text-center py-8">
                  <Lightbulb className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">
                    아직 풀이 기록이 없습니다
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {problemLogs.slice().reverse().map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setProblemInput(item.problem)
                          setSolutionOutput(item.solution)
                        }}
                        className="w-full text-left p-3 rounded-lg border border-border hover:border-accent/50 hover:bg-accent/5 transition-all"
                      >
                        <p className="text-sm font-medium text-foreground line-clamp-2">
                          {item.problem.slice(0, 100)}...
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
