"use client"

import { useAppStore } from "@/lib/store"
import { Sidebar } from "@/components/desktop/sidebar"
import { LoginPage } from "@/components/desktop/login-page"
import { SignupPage } from "@/components/desktop/signup-page"
import { DashboardPage } from "@/components/desktop/dashboard-page"
import { SubjectsPage } from "@/components/desktop/subjects-page"
import { SubjectDetailPage } from "@/components/desktop/subject-detail-page"
import { FolderDetailPage } from "@/components/desktop/folder-detail-page"
import { PdfViewerPage } from "@/components/desktop/pdf-viewer-page"
import { TodosPage } from "@/components/desktop/todos-page"
import { AISummaryPage } from "@/components/desktop/ai-summary-page"
import { AISolvePage } from "@/components/desktop/ai-solve-page"
import { ProfilePage } from "@/components/desktop/profile-page"
export default function UnionApp() {
  const { isAuthenticated, currentScreen } = useAppStore()

  // Auth screens (full page, no sidebar)
  if (!isAuthenticated) {
    if (currentScreen === "signup") {
      return <SignupPage />
    }
    return <LoginPage />
  }

  // PDF Viewer is a special full-screen view
  if (currentScreen === "pdf-viewer") {
    return <PdfViewerPage />
  }

  // Render current screen content
  const renderContent = () => {
    switch (currentScreen) {
      case "home":
        return <DashboardPage />
      case "subjects":
        return <SubjectsPage />
      case "subject-detail":
        return <SubjectDetailPage />
      case "folder-detail":
        return <FolderDetailPage />
      case "todos":
        return <TodosPage />
      case "ai-summary":
        return <AISummaryPage />
      case "ai-solve":
        return <AISolvePage />
      case "profile":
        return <ProfilePage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Left Sidebar Navigation */}
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="ml-64 min-h-screen">
        {renderContent()}
      </main>
    </div>
  )
}
