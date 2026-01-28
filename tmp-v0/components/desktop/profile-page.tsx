"use client"

import { useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Mail,
  BookOpen,
  CheckSquare,
  FileText,
  Sparkles,
  LogOut,
  Settings,
  Bell,
  Shield,
} from "lucide-react"

export function ProfilePage() {
  const { user, logout, subjects, todos, summaryHistory, problemLogs } = useAppStore()
  
  const completedTodos = todos.filter((t) => t.completed).length
  const totalPdfs = subjects.reduce(
    (acc, s) => acc + s.folders.reduce((facc, f) => facc + f.pdfs.length, 0),
    0
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">프로필</h1>
        <p className="text-muted-foreground mt-1">
          계정 정보 및 학습 통계를 확인하세요
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* User Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">계정 정보</CardTitle>
              <CardDescription>
                기본 프로필 정보를 관리하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{user?.name}</h3>
                  <p className="text-muted-foreground">{user?.email}</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">이름</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      value={user?.name || ""}
                      readOnly
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      value={user?.email || ""}
                      readOnly
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline">프로필 수정</Button>
                <Button variant="outline">비밀번호 변경</Button>
              </div>
            </CardContent>
          </Card>

          {/* Settings Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Settings className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">일반 설정</h3>
                    <p className="text-sm text-muted-foreground">앱 기본 설정 관리</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Bell className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">알림 설정</h3>
                    <p className="text-sm text-muted-foreground">알림 및 리마인더</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-chart-3" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">보안</h3>
                    <p className="text-sm text-muted-foreground">보안 및 개인정보</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card
              className="cursor-pointer hover:shadow-md transition-shadow border-destructive/20 hover:border-destructive/50"
              onClick={logout}
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <LogOut className="h-6 w-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">로그아웃</h3>
                    <p className="text-sm text-muted-foreground">계정에서 로그아웃</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">학습 통계</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-foreground">등록된 과목</span>
                </div>
                <span className="text-2xl font-bold text-foreground">{subjects.length}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <CheckSquare className="h-5 w-5 text-accent" />
                  </div>
                  <span className="text-foreground">완료한 할 일</span>
                </div>
                <span className="text-2xl font-bold text-foreground">{completedTodos}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-chart-4" />
                  </div>
                  <span className="text-foreground">관리 중인 자료</span>
                </div>
                <span className="text-2xl font-bold text-foreground">{totalPdfs}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-chart-3" />
                  </div>
                  <span className="text-foreground">AI 사용 횟수</span>
                </div>
                <span className="text-2xl font-bold text-foreground">
                  {summaryHistory.length + problemLogs.length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
