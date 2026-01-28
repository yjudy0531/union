"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, FileText, Brain, History, Loader2, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

export function AIScreen() {
  const { summaryHistory, addSummary, problemLogs, addProblemLog } = useAppStore()
  
  const [summaryInput, setSummaryInput] = useState("")
  const [summaryResult, setSummaryResult] = useState("")
  const [summaryLoading, setSummaryLoading] = useState(false)
  
  const [problemInput, setProblemInput] = useState("")
  const [solutionResult, setSolutionResult] = useState("")
  const [problemLoading, setProblemLoading] = useState(false)

  const [showSummaryHistory, setShowSummaryHistory] = useState(false)
  const [showProblemHistory, setShowProblemHistory] = useState(false)

  const handleSummarize = async () => {
    if (!summaryInput.trim()) return
    setSummaryLoading(true)
    setSummaryResult("")
    
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    const result = `📝 요약 결과

주요 포인트:
• ${summaryInput.slice(0, 50)}...의 핵심 내용을 분석했습니다.
• 주요 개념과 정의를 추출하였습니다.
• 학습에 필요한 키워드를 정리했습니다.

핵심 키워드: 개념, 정의, 원리, 적용

💡 학습 팁: 이 내용을 복습할 때 핵심 키워드를 중심으로 정리하면 효과적입니다.`
    
    setSummaryResult(result)
    addSummary(summaryInput, result)
    setSummaryLoading(false)
  }

  const handleSolve = async () => {
    if (!problemInput.trim()) return
    setProblemLoading(true)
    setSolutionResult("")
    
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2500))
    
    const result = `🔍 문제 분석

문제 유형: 개념 적용 문제

📌 풀이 과정:

1단계: 문제에서 주어진 조건을 파악합니다.
   - "${problemInput.slice(0, 30)}..." 에서 핵심 조건 추출

2단계: 관련 개념 및 공식을 적용합니다.
   - 적용 가능한 원리 확인

3단계: 단계별로 풀이를 진행합니다.

✅ 최종 답안:
문제의 맥락에 따른 해결 방안을 제시합니다.

📚 관련 개념:
- 이 문제는 기본 원리의 이해와 적용을 요구합니다.
- 유사 문제 유형을 더 연습하면 좋습니다.`
    
    setSolutionResult(result)
    addProblemLog(problemInput, result)
    setProblemLoading(false)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">AI 도구</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-medium px-1.5 py-0.5 bg-accent/10 text-accent rounded">
                  Phase 2
                </span>
                <span className="text-sm text-muted-foreground">고급 기능</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6">
        <Tabs defaultValue="summary" className="w-full">
          <TabsList className="w-full h-11 bg-secondary/50 p-1">
            <TabsTrigger value="summary" className="flex-1 h-9">
              <FileText className="w-4 h-4 mr-2" />
              텍스트 요약
            </TabsTrigger>
            <TabsTrigger value="solve" className="flex-1 h-9">
              <Brain className="w-4 h-4 mr-2" />
              문제 풀이
            </TabsTrigger>
          </TabsList>

          {/* Summary Tab */}
          <TabsContent value="summary" className="mt-6 space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  요약할 텍스트 입력
                </label>
                <Textarea
                  placeholder="요약하고 싶은 텍스트를 입력하세요. 교과서 내용, 강의 노트, 논문 등 어떤 텍스트든 가능합니다."
                  value={summaryInput}
                  onChange={(e) => setSummaryInput(e.target.value)}
                  className="min-h-[150px] resize-none"
                />
                <Button
                  onClick={handleSummarize}
                  disabled={!summaryInput.trim() || summaryLoading}
                  className="w-full mt-4"
                >
                  {summaryLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      요약 중...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      AI 요약하기
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Summary Result */}
            {summaryResult && (
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-accent">AI 요약 결과</span>
                  </div>
                  <div className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {summaryResult}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Summary History */}
            {summaryHistory.length > 0 && (
              <div>
                <button
                  onClick={() => setShowSummaryHistory(!showSummaryHistory)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <History className="w-4 h-4" />
                  요약 기록 ({summaryHistory.length})
                  {showSummaryHistory ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                
                {showSummaryHistory && (
                  <div className="mt-3 space-y-2">
                    {summaryHistory.slice(-5).reverse().map((item) => (
                      <Card key={item.id} className="bg-card border-border">
                        <CardContent className="p-3">
                          <p className="text-xs text-muted-foreground mb-1">
                            {new Date(item.createdAt).toLocaleString("ko-KR")}
                          </p>
                          <p className="text-sm text-foreground line-clamp-2">
                            {item.inputText}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Problem Solving Tab */}
          <TabsContent value="solve" className="mt-6 space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  문제 입력
                </label>
                <Textarea
                  placeholder="풀고 싶은 문제를 입력하세요. 수학, 과학, 프로그래밍 등 다양한 문제를 해결해 드립니다."
                  value={problemInput}
                  onChange={(e) => setProblemInput(e.target.value)}
                  className="min-h-[150px] resize-none"
                />
                <Button
                  onClick={handleSolve}
                  disabled={!problemInput.trim() || problemLoading}
                  className="w-full mt-4"
                >
                  {problemLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      분석 중...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      AI 풀이하기
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Solution Result */}
            {solutionResult && (
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">AI 풀이 결과</span>
                  </div>
                  <div className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {solutionResult}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Problem History */}
            {problemLogs.length > 0 && (
              <div>
                <button
                  onClick={() => setShowProblemHistory(!showProblemHistory)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <History className="w-4 h-4" />
                  풀이 기록 ({problemLogs.length})
                  {showProblemHistory ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                
                {showProblemHistory && (
                  <div className="mt-3 space-y-2">
                    {problemLogs.slice(-5).reverse().map((item) => (
                      <Card key={item.id} className="bg-card border-border">
                        <CardContent className="p-3">
                          <p className="text-xs text-muted-foreground mb-1">
                            {new Date(item.createdAt).toLocaleString("ko-KR")}
                          </p>
                          <p className="text-sm text-foreground line-clamp-2">
                            {item.problem}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
