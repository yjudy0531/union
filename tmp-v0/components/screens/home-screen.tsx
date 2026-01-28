"use client"

import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, CheckSquare, Sparkles, FileText, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function HomeScreen() {
  const { user, subjects, todos, setCurrentScreen } = useAppStore()
  const completedTodos = todos.filter((t) => t.completed).length
  const pendingTodos = todos.filter((t) => !t.completed).length

  const quickActions = [
    {
      icon: BookOpen,
      label: "과목 관리",
      description: `${subjects.length}개 과목`,
      screen: "subjects",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: CheckSquare,
      label: "오늘 할 일",
      description: `${pendingTodos}개 남음`,
      screen: "todos",
      color: "bg-accent/10 text-accent",
    },
    {
      icon: Sparkles,
      label: "AI 도구",
      description: "요약 & 문제풀이",
      screen: "ai",
      color: "bg-amber-500/10 text-amber-600",
      badge: "Phase 2",
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-6">
        <div className="max-w-md mx-auto">
          <p className="text-muted-foreground text-sm">안녕하세요,</p>
          <h1 className="text-2xl font-bold text-foreground mt-1">
            {user?.name || "학습자"}님
          </h1>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6 space-y-6">
        {/* Today's Progress */}
        <Card className="bg-card border-border overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-foreground">오늘의 진행 상황</h2>
              <span className="text-xs text-muted-foreground">
                {new Date().toLocaleDateString("ko-KR", {
                  month: "long",
                  day: "numeric",
                  weekday: "short",
                })}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-secondary/50 rounded-xl p-4">
                <div className="text-3xl font-bold text-foreground">{completedTodos}</div>
                <div className="text-sm text-muted-foreground mt-1">완료됨</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-4">
                <div className="text-3xl font-bold text-primary">{pendingTodos}</div>
                <div className="text-sm text-muted-foreground mt-1">남은 할 일</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">진행률</span>
                <span className="font-medium text-foreground">
                  {todos.length > 0 ? Math.round((completedTodos / todos.length) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{
                    width: `${todos.length > 0 ? (completedTodos / todos.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div>
          <h2 className="font-semibold text-foreground mb-3">빠른 접근</h2>
          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Card
                  key={action.screen}
                  className="bg-card border-border cursor-pointer hover:bg-secondary/30 transition-colors"
                  onClick={() => setCurrentScreen(action.screen)}
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", action.color)}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{action.label}</h3>
                        {action.badge && (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 bg-accent/10 text-accent rounded">
                            {action.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recent Subjects */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">최근 과목</h2>
            <button
              onClick={() => setCurrentScreen("subjects")}
              className="text-sm text-primary font-medium"
            >
              전체 보기
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {subjects.slice(0, 4).map((subject) => (
              <Card
                key={subject.id}
                className="bg-card border-border cursor-pointer hover:bg-secondary/30 transition-colors"
                onClick={() => {
                  setCurrentScreen("subject-detail")
                  useAppStore.getState().setCurrentSubjectId(subject.id)
                }}
              >
                <CardContent className="p-4">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-3", subject.color)}>
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-medium text-foreground text-sm">{subject.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {subject.folders.reduce((acc, f) => acc + f.pdfs.length, 0)}개 자료
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
