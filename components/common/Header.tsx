"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, CheckSquare, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils/cn"

export function Header() {
  const pathname = usePathname()

  // 로그인 페이지에서는 Header를 표시하지 않음
  if (pathname === "/login") {
    return null
  }

  const navItems = [
    {
      href: "/",
      label: "과목 관리",
      icon: BookOpen,
    },
    {
      href: "/todos",
      label: "To-Do",
      icon: CheckSquare,
    },
    {
      href: "/ai/summarize",
      label: "AI 요약",
      icon: Sparkles,
    },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname?.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookOpen className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold text-foreground">Union</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
