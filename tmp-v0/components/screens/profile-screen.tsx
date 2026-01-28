"use client"

import { useAppStore } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, BookOpen, CheckSquare, FileText, LogOut, ChevronRight, Settings, Bell, HelpCircle } from "lucide-react"

export function ProfileScreen() {
  const { user, subjects, todos, logout } = useAppStore()
  
  const completedTodos = todos.filter((t) => t.completed).length
  const totalPdfs = subjects.reduce(
    (acc, s) => acc + s.folders.reduce((fAcc, f) => fAcc + f.pdfs.length, 0),
    0
  )

  const stats = [
    { label: "과목", value: subjects.length, icon: BookOpen, color: "text-primary" },
    { label: "완료한 할 일", value: completedTodos, icon: CheckSquare, color: "text-accent" },
    { label: "저장된 자료", value: totalPdfs, icon: FileText, color: "text-amber-500" },
  ]

  const menuItems = [
    { label: "알림 설정", icon: Bell },
    { label: "앱 설정", icon: Settings },
    { label: "도움말", icon: HelpCircle },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-6 pt-12 pb-6">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl font-medium">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold text-foreground">{user?.name || "사용자"}</h1>
            <p className="text-sm text-muted-foreground">{user?.email || "email@example.com"}</p>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Menu */}
        <Card className="bg-card border-border">
          <CardContent className="p-0 divide-y divide-border">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-4 p-4 hover:bg-secondary/30 transition-colors"
                >
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <span className="flex-1 text-left text-foreground">{item.label}</span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              )
            })}
          </CardContent>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full h-12 text-destructive border-destructive/30 hover:bg-destructive/10 bg-transparent"
          onClick={logout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          로그아웃
        </Button>

        {/* App Info */}
        <div className="text-center pt-4">
          <p className="text-xs text-muted-foreground">Union v1.0.0</p>
          <p className="text-xs text-muted-foreground mt-1">© 2026 Union Study Management</p>
        </div>
      </div>
    </div>
  )
}
