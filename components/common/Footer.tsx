"use client"

import { usePathname } from "next/navigation"

export function Footer() {
  const pathname = usePathname()
  const currentYear = new Date().getFullYear()

  // 로그인 페이지에서는 Footer를 표시하지 않음
  if (pathname === "/login") {
    return null
  }

  return (
    <footer className="border-t bg-background">
      <div className="container flex h-16 items-center justify-center px-6">
        <p className="text-sm text-muted-foreground">
          © {currentYear} Union. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
