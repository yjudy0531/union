"use client"

import { Home, BookOpen, CheckSquare, Sparkles, User } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export function BottomNav() {
  const { currentScreen, setCurrentScreen } = useAppStore()

  const navItems = [
    { id: "home", icon: Home, label: "홈" },
    { id: "subjects", icon: BookOpen, label: "과목" },
    { id: "todos", icon: CheckSquare, label: "오늘 할 일" },
    { id: "ai", icon: Sparkles, label: "AI 도구" },
    { id: "profile", icon: User, label: "프로필" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-inset-bottom z-50">
      <div className="max-w-md mx-auto flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentScreen === item.id
          const isAI = item.id === "ai"

          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-all",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
                isAI && "relative"
              )}
            >
              <div className="relative">
                <Icon className={cn("w-5 h-5", isAI && isActive && "text-accent")} />
                {isAI && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
                )}
              </div>
              <span className={cn("text-xs font-medium", isAI && isActive && "text-accent")}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
