import { create } from "zustand"

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

export interface PDF {
  id: string
  name: string
  uploadedAt: Date
  size: string
}

export interface Folder {
  id: string
  name: string
  type: "materials" | "examples"
  pdfs: PDF[]
}

export interface Subject {
  id: string
  name: string
  color: string
  folders: Folder[]
  createdAt: Date
}

export interface SummaryHistory {
  id: string
  inputText: string
  summary: string
  createdAt: Date
}

export interface ProblemLog {
  id: string
  problem: string
  solution: string
  createdAt: Date
}

interface AppState {
  // Auth
  isAuthenticated: boolean
  user: { name: string; email: string } | null
  login: (email: string, password: string) => void
  signup: (name: string, email: string, password: string) => void
  logout: () => void

  // Subjects
  subjects: Subject[]
  addSubject: (name: string, color: string) => void
  deleteSubject: (id: string) => void

  // Folders
  addFolder: (subjectId: string, name: string, type: "materials" | "examples") => void
  deleteFolder: (subjectId: string, folderId: string) => void

  // PDFs
  addPDF: (subjectId: string, folderId: string, pdf: Omit<PDF, "id">) => void
  deletePDF: (subjectId: string, folderId: string, pdfId: string) => void

  // Todos
  todos: Todo[]
  addTodo: (text: string) => void
  deleteTodo: (id: string) => void
  toggleTodo: (id: string) => void

  // AI Features (Phase 2)
  summaryHistory: SummaryHistory[]
  addSummary: (inputText: string, summary: string) => void
  problemLogs: ProblemLog[]
  addProblemLog: (problem: string, solution: string) => void

  // Navigation
  currentScreen: string
  setCurrentScreen: (screen: string) => void
  currentSubjectId: string | null
  setCurrentSubjectId: (id: string | null) => void
  currentFolderId: string | null
  setCurrentFolderId: (id: string | null) => void
  currentPdfId: string | null
  setCurrentPdfId: (id: string | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Auth
  isAuthenticated: false,
  user: null,
  login: (email, _password) =>
    set({
      isAuthenticated: true,
      user: { name: email.split("@")[0], email },
      currentScreen: "home",
    }),
  signup: (name, email, _password) =>
    set({
      isAuthenticated: true,
      user: { name, email },
      currentScreen: "home",
    }),
  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
      currentScreen: "login",
    }),

  // Subjects
  subjects: [
    {
      id: "1",
      name: "수학",
      color: "bg-blue-500",
      createdAt: new Date(),
      folders: [
        { id: "f1", name: "자료 폴더", type: "materials", pdfs: [] },
        { id: "f2", name: "예제 폴더", type: "examples", pdfs: [] },
      ],
    },
    {
      id: "2",
      name: "물리학",
      color: "bg-emerald-500",
      createdAt: new Date(),
      folders: [
        { id: "f3", name: "자료 폴더", type: "materials", pdfs: [] },
        { id: "f4", name: "예제 폴더", type: "examples", pdfs: [] },
      ],
    },
  ],
  addSubject: (name, color) =>
    set((state) => ({
      subjects: [
        ...state.subjects,
        {
          id: Date.now().toString(),
          name,
          color,
          createdAt: new Date(),
          folders: [
            { id: `f${Date.now()}-1`, name: "자료 폴더", type: "materials", pdfs: [] },
            { id: `f${Date.now()}-2`, name: "예제 폴더", type: "examples", pdfs: [] },
          ],
        },
      ],
    })),
  deleteSubject: (id) =>
    set((state) => ({
      subjects: state.subjects.filter((s) => s.id !== id),
    })),

  // Folders
  addFolder: (subjectId, name, type) =>
    set((state) => ({
      subjects: state.subjects.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              folders: [...s.folders, { id: Date.now().toString(), name, type, pdfs: [] }],
            }
          : s
      ),
    })),
  deleteFolder: (subjectId, folderId) =>
    set((state) => ({
      subjects: state.subjects.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              folders: s.folders.filter((f) => f.id !== folderId),
            }
          : s
      ),
    })),

  // PDFs
  addPDF: (subjectId, folderId, pdf) =>
    set((state) => ({
      subjects: state.subjects.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              folders: s.folders.map((f) =>
                f.id === folderId
                  ? {
                      ...f,
                      pdfs: [...f.pdfs, { ...pdf, id: Date.now().toString() }],
                    }
                  : f
              ),
            }
          : s
      ),
    })),
  deletePDF: (subjectId, folderId, pdfId) =>
    set((state) => ({
      subjects: state.subjects.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              folders: s.folders.map((f) =>
                f.id === folderId
                  ? {
                      ...f,
                      pdfs: f.pdfs.filter((p) => p.id !== pdfId),
                    }
                  : f
              ),
            }
          : s
      ),
    })),

  // Todos
  todos: [
    { id: "1", text: "수학 과제 제출하기", completed: false, createdAt: new Date() },
    { id: "2", text: "물리학 Chapter 5 복습", completed: true, createdAt: new Date() },
    { id: "3", text: "프로그래밍 실습 예제 풀기", completed: false, createdAt: new Date() },
  ],
  addTodo: (text) =>
    set((state) => ({
      todos: [
        ...state.todos,
        { id: Date.now().toString(), text, completed: false, createdAt: new Date() },
      ],
    })),
  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    })),

  // AI Features (Phase 2)
  summaryHistory: [],
  addSummary: (inputText, summary) =>
    set((state) => ({
      summaryHistory: [
        ...state.summaryHistory,
        { id: Date.now().toString(), inputText, summary, createdAt: new Date() },
      ],
    })),
  problemLogs: [],
  addProblemLog: (problem, solution) =>
    set((state) => ({
      problemLogs: [
        ...state.problemLogs,
        { id: Date.now().toString(), problem, solution, createdAt: new Date() },
      ],
    })),

  // Navigation
  currentScreen: "login",
  setCurrentScreen: (screen) => set({ currentScreen: screen }),
  currentSubjectId: null,
  setCurrentSubjectId: (id) => set({ currentSubjectId: id }),
  currentFolderId: null,
  setCurrentFolderId: (id) => set({ currentFolderId: id }),
  currentPdfId: null,
  setCurrentPdfId: (id) => set({ currentPdfId: id }),
}))
