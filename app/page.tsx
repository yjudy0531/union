import { MainSummarySection } from "@/components/main/MainSummarySection"
import { MainSubjectList } from "@/components/main/MainSubjectList"
import { MainTodoList } from "@/components/main/MainTodoList"
import { MainAISection } from "@/components/main/MainAISection"

// TODO: Replace with actual data fetching from Supabase
// This is dummy data for UI development
const dummySubjects = [
  {
    id: "1",
    name: "수학",
    color: "bg-blue-500",
    folderCount: 3,
    pdfCount: 12,
  },
  {
    id: "2",
    name: "물리학",
    color: "bg-emerald-500",
    folderCount: 2,
    pdfCount: 8,
  },
  {
    id: "3",
    name: "영어",
    color: "bg-amber-500",
    folderCount: 4,
    pdfCount: 15,
  },
]

const dummyTodos = [
  {
    id: "1",
    text: "수학 Chapter 3 복습하기",
    completed: false,
  },
  {
    id: "2",
    text: "물리학 실험 보고서 작성",
    completed: false,
  },
  {
    id: "3",
    text: "영어 단어 50개 암기",
    completed: true,
  },
  {
    id: "4",
    text: "수학 문제집 10페이지 풀기",
    completed: false,
  },
]

export default function HomePage() {
  const subjectCount = dummySubjects.length
  const todoCount = dummyTodos.length

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          대시보드
        </h1>
        <p className="text-muted-foreground">
          학습 현황을 한눈에 확인하세요
        </p>
      </div>

      {/* Summary Section */}
      <div className="mb-8">
        <MainSummarySection
          subjectCount={subjectCount}
          todoCount={todoCount}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column - Subjects */}
        <div className="lg:col-span-2">
          <MainSubjectList subjects={dummySubjects} />
        </div>

        {/* Right Column - Todos and AI */}
        <div className="space-y-6">
          <MainTodoList todos={dummyTodos} />
          <MainAISection />
        </div>
      </div>
    </div>
  )
}
