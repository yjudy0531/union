"use client"

import React from "react"

import { cn } from "@/lib/utils"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  BookOpen,
  CheckSquare,
  Sparkles,
  FileText,
  Lightbulb,
  User,
  LogOut,
  Plus,
} from "lucide-react"

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  screen: string
}

const phase1Items: NavItem[] = [
  { id: "home", label: "대시보드", icon: <Home className="h-5 w-5" />, screen: "home" },
  { id: "subjects", label: "과목 관리", icon: <BookOpen className="h-5 w-5" />, screen: "subjects" },
  { id: "todos", label: "오늘의 할 일", icon: <CheckSquare className="h-5 w-5" />, screen: "todos" },
]

const phase2Items: NavItem[] = [
  { id: "ai-summary", label: "텍스트 요약", icon: <FileText className="h-5 w-5" />, screen: "ai-summary" },
  { id: "ai-solve", label: "문제 풀이", icon: <Lightbulb className="h-5 w-5" />, screen: "ai-solve" },
]

const accountItems: NavItem[] = [
  { id: "profile", label: "프로필", icon: <User className="h-5 w-5" />, screen: "profile" },
]

export function Sidebar() {
  const { currentScreen, setCurrentScreen, user, logout, subjects } = useAppStore()

  const isPhase2Screen = currentScreen === "ai-summary" || currentScreen === "ai-solve"

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col h-screen fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary">Union</h1>
        <p className="text-sm text-muted-foreground mt-1">Study Management</p>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        {/* Phase 1: Core Features */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
            기본 기능
          </h3>
          <div className="space-y-1">
            {phase1Items.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.screen)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  currentScreen === item.screen || currentScreen.startsWith(item.screen)
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phase 2: AI Tools */}
        <div className="mb-6">
          <div className="flex items-center gap-2 px-3 mb-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              AI 도구
            </h3>
            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 bg-accent/10 text-accent border-accent/30">
              Phase 2
            </Badge>
          </div>
          <div className="space-y-1">
            {phase2Items.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.screen)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  currentScreen === item.screen
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground hover:bg-accent/10"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Account */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
            계정
          </h3>
          <div className="space-y-1">
            {accountItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.screen)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  currentScreen === item.screen
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Subject Quick Access */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              과목 목록
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setCurrentScreen("subjects")}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-1">
            {subjects.slice(0, 5).map((subject) => (
              <button
                key={subject.id}
                onClick={() => {
                  useAppStore.getState().setCurrentSubjectId(subject.id)
                  setCurrentScreen("subject-detail")
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-muted transition-colors"
              >
                <div className={cn("w-3 h-3 rounded-full", subject.color)} />
                <span className="truncate">{subject.name}</span>
              </button>
            ))}
            {subjects.length === 0 && (
              <p className="text-xs text-muted-foreground px-3 py-2">
                아직 과목이 없습니다
              </p>
            )}
          </div>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground"
          onClick={logout}
        >
          <LogOut className="h-5 w-5" />
          로그아웃
        </Button>
      </div>
    </aside>
  )
}
