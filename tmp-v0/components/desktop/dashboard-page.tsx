"use client"

import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  BookOpen,
  CheckSquare,
  FileText,
  Sparkles,
  ArrowRight,
  Plus,
} from "lucide-react"

export function DashboardPage() {
  const { user, subjects, todos, toggleTodo, setCurrentScreen, summaryHistory, problemLogs } = useAppStore()
  
  const completedTodos = todos.filter((t) => t.completed).length
  const totalPdfs = subjects.reduce(
    (acc, s) => acc + s.folders.reduce((facc, f) => facc + f.pdfs.length, 0),
    0
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          안녕하세요, {user?.name}님
        </h1>
        <p className="text-muted-foreground mt-1">
          오늘도 열심히 학습해볼까요?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">등록된 과목</p>
                <p className="text-3xl font-bold text-foreground mt-1">{subjects.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">오늘의 할 일</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {completedTodos}/{todos.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <CheckSquare className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">관리 중인 자료</p>
                <p className="text-3xl font-bold text-foreground mt-1">{totalPdfs}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-chart-4/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-chart-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AI 사용 횟수</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {summaryHistory.length + problemLogs.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-chart-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subjects */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">내 과목</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentScreen("subjects")}
              className="text-muted-foreground"
            >
              전체 보기
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {subjects.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">등록된 과목이 없습니다</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 bg-transparent"
                  onClick={() => setCurrentScreen("subjects")}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  과목 추가하기
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    onClick={() => {
                      useAppStore.getState().setCurrentSubjectId(subject.id)
                      setCurrentScreen("subject-detail")
                    }}
                    className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/50 transition-all text-left"
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", subject.color)}>
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground truncate">{subject.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {subject.folders.reduce((acc, f) => acc + f.pdfs.length, 0)} 자료
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Today's Todos */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">오늘의 할 일</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentScreen("todos")}
              className="text-muted-foreground"
            >
              전체 보기
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {todos.length === 0 ? (
              <div className="text-center py-8">
                <CheckSquare className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">할 일이 없습니다</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todos.slice(0, 5).map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => toggleTodo(todo.id)}
                    />
                    <span
                      className={cn(
                        "flex-1 text-sm",
                        todo.completed && "line-through text-muted-foreground"
                      )}
                    >
                      {todo.text}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">AI 학습 도구</CardTitle>
              <Badge variant="secondary" className="bg-accent/10 text-accent">
                Phase 2
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setCurrentScreen("ai-summary")}
                className="flex items-center gap-4 p-6 rounded-xl border border-border hover:border-accent/50 hover:bg-accent/5 transition-all text-left"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <FileText className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">텍스트 요약</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    긴 텍스트를 AI가 핵심만 요약해드립니다
                  </p>
                </div>
              </button>
              
              <button
                onClick={() => setCurrentScreen("ai-solve")}
                className="flex items-center gap-4 p-6 rounded-xl border border-border hover:border-accent/50 hover:bg-accent/5 transition-all text-left"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Sparkles className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">문제 풀이</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    어려운 문제를 AI가 풀이와 함께 설명해드립니다
                  </p>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
